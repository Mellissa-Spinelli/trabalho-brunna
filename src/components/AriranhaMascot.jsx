const moodLabels = {
  idle: 'observando com curiosidade',
  thinking: 'pensando na resposta',
  writing: 'escrevendo uma resposta',
  talking: 'conversando',
  correct: 'comemorando um acerto',
  incorrect: 'incentivando a estudante',
  curious: 'observando com curiosidade',
};

const imageBase = `${import.meta.env.BASE_URL}images/`;

function recoverMascotImage(event) {
  const image = event.currentTarget;
  if (image.dataset.recovered) {
    image.hidden = true;
    return;
  }
  image.dataset.recovered = 'true';
  image.src = `${imageBase}ariranha.jpg`;
}

export default function AriranhaMascot({ mood = 'idle', className = '', compact = false }) {
  return (
    <div className={`ariranha-mascot mood-${mood} ${compact ? 'is-compact' : ''} ${className}`.trim()}>
      <img className="mascot-art" src={`${imageBase}${mood === 'writing' ? 'ariranha-writing.jpg' : 'ariranha.jpg'}`} onError={recoverMascotImage} alt="" aria-hidden="true" />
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
