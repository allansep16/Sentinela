import { useState, useMemo } from 'react';
import Medidor from './components/Medidor.jsx';
import GeradorSenha from './components/GeradorSenha.jsx';
import { analisarSenha } from './utils/senha.js';
import { verificarVazamento } from './utils/vazamento.js';

const LABELS_CRITERIO = {
  comprimento: 'Pelo menos 12 caracteres',
  minusculas: 'Letras minúsculas',
  maiusculas: 'Letras maiúsculas',
  numeros: 'Números',
  simbolos: 'Símbolos',
};

function App() {
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [statusVazamento, setStatusVazamento] = useState(null);
  const [verificando, setVerificando] = useState(false);
  const [erroVazamento, setErroVazamento] = useState(null);

  const analise = useMemo(() => analisarSenha(senha), [senha]);

  const handleSenhaChange = (valor) => {
    setSenha(valor);
    setStatusVazamento(null);
    setErroVazamento(null);
  };

  const checarVazamento = async () => {
    if (!senha) return;
    setVerificando(true);
    setErroVazamento(null);
    try {
      const resultado = await verificarVazamento(senha);
      setStatusVazamento(resultado);
    } catch (err) {
      setErroVazamento(err.message);
    } finally {
      setVerificando(false);
    }
  };

  return (
    <div className="app">
      <header className="cabecalho">
        <span className="selo-blueprint">ESQUEMA DE SEGURANÇA</span>
        <h1 className="titulo-app">Sentinela</h1>
        <p className="subtitulo-app">
          Meça a força da sua senha e confira se ela já apareceu em algum vazamento conhecido —
          sem que ela saia do seu navegador.
        </p>
      </header>

      <div className="grade">
        <section className="painel painel-principal">
          <h2 className="painel-titulo">Testar uma senha</h2>

          <div className="campo-senha">
            <input
              type={mostrarSenha ? 'text' : 'password'}
              value={senha}
              onChange={(e) => handleSenhaChange(e.target.value)}
              placeholder="Digite ou cole uma senha"
              className="input-senha"
              autoComplete="off"
              spellCheck="false"
            />
            <button className="btn-olho" onClick={() => setMostrarSenha((v) => !v)} type="button">
              {mostrarSenha ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>

          <Medidor pontuacao={analise.pontuacao} nivel={analise.nivel || 'vazio'} bits={analise.bits} />

          {senha && (
            <div className="lista-criterios">
              {Object.entries(LABELS_CRITERIO).map(([chave, label]) => (
                <span key={chave} className={`criterio ${analise.criterios[chave] ? 'criterio-ok' : ''}`}>
                  {analise.criterios[chave] ? '✓' : '·'} {label}
                </span>
              ))}
            </div>
          )}

          {analise.avisos.length > 0 && (
            <ul className="lista-avisos">
              {analise.avisos.map((aviso, i) => <li key={i}>{aviso}</li>)}
            </ul>
          )}

          <div className="bloco-vazamento">
            <button className="btn-verificar" onClick={checarVazamento} disabled={!senha || verificando}>
              {verificando ? 'Consultando...' : 'Verificar em vazamentos conhecidos'}
            </button>
            <p className="nota-privacidade">
              Só os 5 primeiros caracteres do hash da senha são enviados (modelo k-anonymity) — a senha em si nunca sai do seu navegador.
            </p>

            {erroVazamento && <p className="resultado-erro">{erroVazamento}</p>}

            {statusVazamento && (
              <div className={`resultado-vazamento ${statusVazamento.vazada ? 'resultado-ruim' : 'resultado-bom'}`}>
                {statusVazamento.vazada
                  ? `Encontrada em vazamentos ${statusVazamento.vezes.toLocaleString('pt-BR')} vezes. Troque essa senha.`
                  : 'Não encontrada em nenhum vazamento conhecido.'}
              </div>
            )}
          </div>
        </section>

        <section className="painel">
          <GeradorSenha onUsarSenha={handleSenhaChange} />
        </section>
      </div>
    </div>
  );
}

export default App;
