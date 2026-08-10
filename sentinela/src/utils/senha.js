const PADROES_COMUNS = [
  /^(123|1234|12345|123456|password|senha|qwerty|admin|letmein|welcome|abc123)/i,
  /^(.)\1{3,}$/, // caractere repetido, ex: aaaa
];

const SEQUENCIAS = ['0123456789', 'abcdefghijklmnopqrstuvwxyz', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

function temSequencia(senha) {
  const s = senha.toLowerCase();
  for (const seq of SEQUENCIAS) {
    for (let i = 0; i <= seq.length - 4; i++) {
      if (s.includes(seq.slice(i, i + 4))) return true;
    }
  }
  return false;
}

export function analisarSenha(senha) {
  if (!senha) {
    return { pontuacao: 0, nivel: 'vazio', bits: 0, avisos: [], criterios: {} };
  }

  const criterios = {
    comprimento: senha.length >= 12,
    minusculas: /[a-z]/.test(senha),
    maiusculas: /[A-Z]/.test(senha),
    numeros: /[0-9]/.test(senha),
    simbolos: /[^a-zA-Z0-9]/.test(senha),
  };

  let tamanhoAlfabeto = 0;
  if (criterios.minusculas) tamanhoAlfabeto += 26;
  if (criterios.maiusculas) tamanhoAlfabeto += 26;
  if (criterios.numeros) tamanhoAlfabeto += 10;
  if (criterios.simbolos) tamanhoAlfabeto += 32;

  const bits = tamanhoAlfabeto > 0 ? Math.round(senha.length * Math.log2(tamanhoAlfabeto)) : 0;

  const avisos = [];
  let penalidade = 0;

  if (senha.length < 8) {
    avisos.push('Menos de 8 caracteres — fácil de quebrar por força bruta.');
    penalidade += 30;
  }
  if (PADROES_COMUNS.some((p) => p.test(senha))) {
    avisos.push('Contém um padrão muito comum (ex: "123456", "senha", letras repetidas).');
    penalidade += 35;
  }
  if (temSequencia(senha)) {
    avisos.push('Contém uma sequência previsível do teclado ou alfabeto.');
    penalidade += 20;
  }
  if (!criterios.simbolos && !criterios.numeros) {
    avisos.push('Só usa letras — misture números e símbolos.');
    penalidade += 15;
  }

  let pontuacao = Math.min(100, Math.max(0, Math.round((bits / 80) * 100) - penalidade));

  let nivel = 'fraca';
  if (pontuacao >= 80) nivel = 'excelente';
  else if (pontuacao >= 60) nivel = 'forte';
  else if (pontuacao >= 35) nivel = 'media';

  return { pontuacao, nivel, bits, avisos, criterios };
}

export function gerarSenha({ comprimento = 16, maiusculas = true, minusculas = true, numeros = true, simbolos = true }) {
  const conjuntos = {
    minusculas: 'abcdefghijklmnopqrstuvwxyz',
    maiusculas: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    numeros: '0123456789',
    simbolos: '!@#$%^&*()-_=+[]{}?',
  };

  let alfabeto = '';
  if (minusculas) alfabeto += conjuntos.minusculas;
  if (maiusculas) alfabeto += conjuntos.maiusculas;
  if (numeros) alfabeto += conjuntos.numeros;
  if (simbolos) alfabeto += conjuntos.simbolos;
  if (!alfabeto) alfabeto = conjuntos.minusculas;

  const valores = new Uint32Array(comprimento);
  crypto.getRandomValues(valores);

  let senha = '';
  for (let i = 0; i < comprimento; i++) {
    senha += alfabeto[valores[i] % alfabeto.length];
  }
  return senha;
}
