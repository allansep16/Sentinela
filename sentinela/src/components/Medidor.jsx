const CORES_NIVEL = {
  vazio: '#3a4f6b',
  fraca: '#e2725b',
  media: '#f4a300',
  forte: '#4fd1c5',
  excelente: '#4fd1c5',
};

const LABELS_NIVEL = {
  vazio: 'AGUARDANDO',
  fraca: 'FRÁGIL',
  media: 'MODERADA',
  forte: 'RESISTENTE',
  excelente: 'BLINDADA',
};

function Medidor({ pontuacao, nivel, bits }) {
  const angulo = -90 + (pontuacao / 100) * 180;
  const cor = CORES_NIVEL[nivel];

  return (
    <div className="medidor">
      <svg viewBox="0 0 200 120" className="medidor-svg">
        <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#1e3350" strokeWidth="10" strokeLinecap="round" />
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={cor}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${(pontuacao / 100) * 251.2} 251.2`}
          style={{ transition: 'stroke-dasharray 0.3s ease, stroke 0.3s ease' }}
        />
        {[0, 25, 50, 75, 100].map((marca) => {
          const a = (-90 + (marca / 100) * 180) * (Math.PI / 180);
          const x1 = 100 + 68 * Math.cos(a);
          const y1 = 100 + 68 * Math.sin(a);
          const x2 = 100 + 78 * Math.cos(a);
          const y2 = 100 + 78 * Math.sin(a);
          return <line key={marca} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4a6280" strokeWidth="2" />;
        })}
        <line
          x1="100"
          y1="100"
          x2={100 + 62 * Math.cos((angulo * Math.PI) / 180)}
          y2={100 + 62 * Math.sin((angulo * Math.PI) / 180)}
          stroke={cor}
          strokeWidth="2.5"
          style={{ transition: 'all 0.3s ease' }}
        />
        <circle cx="100" cy="100" r="5" fill={cor} />
      </svg>
      <div className="medidor-leitura">
        <span className="medidor-nivel" style={{ color: cor }}>{LABELS_NIVEL[nivel]}</span>
        <span className="medidor-bits">{bits} bits de entropia</span>
      </div>
    </div>
  );
}

export default Medidor;
