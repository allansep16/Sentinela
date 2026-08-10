import { useState } from 'react';
import { gerarSenha } from '../utils/senha.js';

function GeradorSenha({ onUsarSenha }) {
  const [comprimento, setComprimento] = useState(16);
  const [opcoes, setOpcoes] = useState({ maiusculas: true, minusculas: true, numeros: true, simbolos: true });
  const [senhaGerada, setSenhaGerada] = useState('');
  const [copiado, setCopiado] = useState(false);

  const gerar = () => {
    const nova = gerarSenha({ comprimento, ...opcoes });
    setSenhaGerada(nova);
    setCopiado(false);
  };

  const copiar = () => {
    navigator.clipboard.writeText(senhaGerada);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1800);
  };

  const alternarOpcao = (chave) => setOpcoes((atual) => ({ ...atual, [chave]: !atual[chave] }));

  return (
    <div className="gerador">
      <h2 className="painel-titulo">Gerar senha forte</h2>

      {senhaGerada && (
        <div className="senha-gerada">
          <span className="senha-gerada-texto">{senhaGerada}</span>
          <button className="btn-copiar" onClick={copiar}>{copiado ? 'Copiado ✓' : 'Copiar'}</button>
        </div>
      )}

      <div className="controle-comprimento">
        <label>Comprimento: <strong>{comprimento}</strong></label>
        <input
          type="range"
          min="8"
          max="32"
          value={comprimento}
          onChange={(e) => setComprimento(Number(e.target.value))}
        />
      </div>

      <div className="opcoes-geracao">
        {[
          ['maiusculas', 'A-Z'],
          ['minusculas', 'a-z'],
          ['numeros', '0-9'],
          ['simbolos', '!@#$'],
        ].map(([chave, label]) => (
          <button
            key={chave}
            type="button"
            className={`chip-opcao ${opcoes[chave] ? 'chip-opcao-ativo' : ''}`}
            onClick={() => alternarOpcao(chave)}
          >
            {label}
          </button>
        ))}
      </div>

      <button className="btn-gerar" onClick={gerar}>Gerar senha</button>
      {senhaGerada && (
        <button className="btn-usar" onClick={() => onUsarSenha(senhaGerada)}>
          Testar essa senha no medidor ↑
        </button>
      )}
    </div>
  );
}

export default GeradorSenha;
