async function sha1Hex(texto) {
  const dados = new TextEncoder().encode(texto);
  const hashBuffer = await crypto.subtle.digest('SHA-1', dados);
  const bytes = Array.from(new Uint8Array(hashBuffer));
  return bytes.map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

// Modelo k-anonymity: só os 5 primeiros caracteres do hash saem do navegador.
// A senha real e o hash completo nunca são enviados pra nenhum servidor.
export async function verificarVazamento(senha) {
  const hash = await sha1Hex(senha);
  const prefixo = hash.slice(0, 5);
  const sufixo = hash.slice(5);

  const resposta = await fetch(`https://api.pwnedpasswords.com/range/${prefixo}`);
  if (!resposta.ok) throw new Error('Não foi possível consultar o serviço agora.');

  const texto = await resposta.text();
  const linhas = texto.split('\n');

  for (const linha of linhas) {
    const [sufixoLinha, contagem] = linha.trim().split(':');
    if (sufixoLinha === sufixo) {
      return { vazada: true, vezes: parseInt(contagem, 10) };
    }
  }
  return { vazada: false, vezes: 0 };
}
