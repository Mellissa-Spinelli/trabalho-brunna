const items = [
  { key: 'answered', label: 'Respondidas', icon: '01', tone: 'gold' },
  { key: 'correct', label: 'Acertos', icon: '✓', tone: 'green' },
  { key: 'incorrect', label: 'Erros', icon: '×', tone: 'wine' },
];

export default function Scoreboard({ stats, percent }) {
  return (
    <div className="scoreboard" aria-label="Placar do jogo">
      {items.map((item) => (
        <div className="score-card" key={item.key}>
          <span className={`score-icon ${item.tone}`} aria-hidden="true">{item.icon}</span>
          <span className="score-copy"><strong>{stats[item.key]}{item.key === 'answered' ? <small> / 20</small> : null}</strong><small>{item.label}</small></span>
        </div>
      ))}
      <div className="score-card percentage-card"><span className="score-icon paper" aria-hidden="true">%</span><span className="score-copy"><strong>{percent}%</strong><small>Aproveitamento</small></span></div>
    </div>
  );
}
