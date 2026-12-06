const moodLabels = {
  idle: 'observando com curiosidade',
  thinking: 'pensando na resposta',
  writing: 'escrevendo uma resposta',
  talking: 'conversando',
  correct: 'comemorando um acerto',
  incorrect: 'incentivando a estudante',
  curious: 'observando com curiosidade',
};

export default function AriranhaMascot({ mood = 'idle', className = '', compact = false }) {
  return (
    <div className={`ariranha-mascot mood-${mood} ${compact ? 'is-compact' : ''} ${className}`.trim()}>
      <img className="mascot-art" src={mood === 'writing' ? './images/ariranha-writing.jpg' : './images/ariranha.jpg'} alt="" aria-hidden="true" />
      <span className="mascot-mouth" aria-hidden="true" />
      <span className="mascot-eyelids" aria-hidden="true" />
      <span className="mascot-thought" aria-hidden="true"><i /><i /><i /></span>
      <span className="mascot-reaction" aria-hidden="true">
        {mood === 'correct' ? '✓' : mood === 'incorrect' ? '×' : mood === 'writing' ? '✒' : ''}
      </span>
      <span className="sr-only">Ariranha, O Escritor de Canaã, {moodLabels[mood] ?? moodLabels.idle}.</span>
    </div>
  );
}
