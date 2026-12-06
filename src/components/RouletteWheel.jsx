import { questions } from '../data/questions.js';

function pointAt(angle, radius) {
  const radians = (angle * Math.PI) / 180;
  return { x: 100 + radius * Math.cos(radians), y: 100 + radius * Math.sin(radians) };
}

function segmentPath(index) {
  const start = pointAt(-90 + index * 18, 91);
  const end = pointAt(-90 + (index + 1) * 18, 91);
  return `M 100 100 L ${start.x} ${start.y} A 91 91 0 0 1 ${end.x} ${end.y} Z`;
}

export default function RouletteWheel({ rotation = 0, spinning = false, selectedId }) {
  return (
    <div className={`wheel-wrap ${spinning ? 'is-spinning' : ''}`}>
      <span className="wheel-pointer" aria-hidden="true"><svg viewBox="0 0 30 36"><path d="M15 36 1 2l14 8L29 2 15 36Z" fill="var(--gold)" stroke="var(--coffee)" strokeWidth="2" strokeLinejoin="round" /></svg></span>
      <div className="wheel-rim">
        <svg className="wheel" viewBox="0 0 200 200" style={{ transform: `rotate(${rotation}deg)` }} role="img" aria-label="Roleta literária com vinte casas numeradas">
          <circle cx="100" cy="100" r="96" fill="var(--cream)" />
          {questions.map((question, index) => {
            const label = pointAt(-90 + index * 18 + 9, 70);
            return (
              <g key={question.id}>
                <path className={`wheel-segment color-${index % 5} ${selectedId === question.id ? 'is-selected' : ''}`} d={segmentPath(index)} />
                <text className="wheel-label" x={label.x} y={label.y + 3}>{String(question.id).padStart(2, '0')}</text>
              </g>
            );
          })}
          <circle cx="100" cy="100" r="17" fill="var(--cream)" stroke="var(--caramel)" strokeWidth="2" />
          <circle cx="100" cy="100" r="5" fill="var(--wine)" />
        </svg>
      </div>
      <span className="wheel-spark spark-one" aria-hidden="true">✳</span>
      <span className="wheel-spark spark-two" aria-hidden="true">❧</span>
    </div>
  );
}
