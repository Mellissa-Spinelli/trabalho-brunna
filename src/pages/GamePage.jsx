import { questions } from '../data/questions.js';
import { SITE_NAME } from '../data/site.js';
import { useWheelGame } from '../hooks/useWheelGame.js';
import Scoreboard from '../components/Scoreboard.jsx';
import RouletteWheel from '../components/RouletteWheel.jsx';
import AriranhaMascot from '../components/AriranhaMascot.jsx';

function performanceMessage(correct) {
  if (correct >= 18) return 'Excelente! Você demonstrou um ótimo domínio sobre Graça Aranha e o Pré-Modernismo.';
  if (correct >= 15) return 'Muito bem! Você conhece bastante sobre o universo literário de Canaã.';
  if (correct >= 10) return 'Bom trabalho! Você já compreendeu vários conceitos importantes. Continue explorando o conteúdo.';
  return 'Essa foi uma jornada de aprendizado! Aproveite para revisar os conteúdos e tentar novamente.';
}

export default function GamePage() {
  const game = useWheelGame();
  const question = game.currentQuestion;
  const percent = Math.round((game.stats.correct / questions.length) * 100);
  const progress = Math.round((game.stats.answered / questions.length) * 100);

  function restart() {
    game.restart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <main className="game-page container">
      <div className="game-heading">
        <div><p className="eyebrow dark-eyebrow"><span className="eyebrow-dot" /> CADERNO DE RESPOSTAS · 20 QUESTÕES</p><h1>O grande desafio<br /><em>literário.</em></h1><p>Uma jornada pelo universo de Graça Aranha. Gire, responda e descubra o que ficou na memória.</p></div>
        {!game.finished && <button className="reset-button" type="button" onClick={restart}><span aria-hidden="true">↺</span> Reiniciar partida</button>}
      </div>

      <Scoreboard stats={game.stats} percent={percent} />
      <div className="progress-block"><div className="progress-label"><span>Progresso da leitura</span><span>{game.stats.answered} de {questions.length} respondidas</span></div><div className="progress-track" role="progressbar" aria-label="Progresso das perguntas respondidas" aria-valuemin="0" aria-valuemax={questions.length} aria-valuenow={game.stats.answered}><span style={{ width: `${progress}%` }} /></div></div>

      {game.finished ? (
        <section className="results-panel" aria-live="polite">
          <AriranhaMascot mood={game.stats.correct >= 10 ? 'correct' : 'incorrect'} className="result-mascot" />
          <div className="result-seal"><span>{game.stats.correct}</span><small>DE 20</small></div>
          <p className="eyebrow dark-eyebrow">FIM DA JORNADA</p><h2>Seu percurso<br /><em>pela literatura.</em></h2>
          <p className="result-message">{performanceMessage(game.stats.correct)}</p>
          <div className="result-stats"><div><b>{game.stats.answered}</b><span>Perguntas respondidas</span></div><div><b>{game.stats.correct}</b><span>Acertos</span></div><div><b>{game.stats.incorrect}</b><span>Erros</span></div><div><b>{percent}%</b><span>Aproveitamento</span></div></div>
          <button className="button button-primary result-restart" type="button" onClick={restart}>Jogar novamente <span aria-hidden="true">↻</span></button>
          <a className="text-link return-link" href="#/">Voltar ao conteúdo <span aria-hidden="true">↑</span></a>
        </section>
      ) : (
        <section className="game-board" aria-label="Roleta literária e pergunta">
          <div className="wheel-panel">
            <div className="panel-heading"><span className="panel-heading-dot" /> ROLETA LITERÁRIA <span>01 — 20</span></div>
            <div className="wheel-stage"><div className="wheel-ground" aria-hidden="true" /><RouletteWheel rotation={game.rotation} spinning={game.spinning} selectedId={question?.id} /></div>
            <button className={`spin-button ${game.spinning ? 'is-loading' : ''}`} type="button" onClick={game.spin} disabled={game.spinning || Boolean(question)}><span className="spin-icon" aria-hidden="true">{game.spinning ? '◌' : '↻'}</span>{game.spinning ? 'A roleta está girando…' : question ? `Questão ${String(question.id).padStart(2, '0')} sorteada` : 'Girar roleta'}{!game.spinning && !question && <span className="spin-arrow" aria-hidden="true">↗</span>}</button>
            <p className="spin-hint">Cada número guarda uma das 20 questões oficiais.</p>
          </div>

          <div className={`question-panel ${game.result ? `has-${game.result}` : ''}`}>
            <div className="question-panel-head"><span className="question-kicker">{question ? 'QUESTÃO SORTEADA' : 'PRÓXIMA PÁGINA'}</span><span className="question-count">{String(Math.min(game.usedCount, questions.length)).padStart(2, '0')} <i>/ 20</i></span></div>
            {!question ? (
              <div className="question-empty"><span className="question-ornament" aria-hidden="true">❧</span><h2>{game.spinning ? 'A sorte está girando.' : 'Pronta para começar?'}</h2><p>{game.spinning ? 'Uma questão está a caminho. Prepare a curiosidade.' : 'Gire a roleta para sortear uma pergunta. Cada questão aparece uma única vez na partida.'}</p>{game.notice && <p className="round-notice" role="status">{game.notice}</p>}<div className="question-empty-footer"><span>✳</span> UMA PERGUNTA POR GIRO</div></div>
            ) : (
              <div className="question-active" key={question.id}>
                <span className="category-pill">{question.category}</span><h2>{question.prompt}</h2>
                <div className="answer-list" role="group" aria-label="Alternativas de resposta">
                  {question.options.map((option, index) => {
                    const isRight = index === question.answer;
                    const isChosen = index === game.selectedAnswer;
                    const stateClass = game.result && isRight ? 'is-correct' : game.result && isChosen ? 'is-incorrect' : '';
                    return <button className={`answer-option ${stateClass}`} key={option} type="button" onClick={() => game.answer(index)} disabled={game.result !== null}><span className="answer-letter">{String.fromCharCode(65 + index)}</span><span className="answer-text">{option}</span>{game.result && isRight && <span className="answer-mark" aria-label="Resposta correta">✓</span>}{game.result && isChosen && !isRight && <span className="answer-mark" aria-label="Sua escolha">×</span>}</button>;
                  })}
                </div>
                {game.result ? <div className={`feedback-box ${game.result}`} role="status" aria-live="polite"><AriranhaMascot mood={game.result} compact /><span><b>{game.result === 'correct' ? 'Excelente! Uma resposta digna de uma boa leitora!' : 'Não desanime! Até os melhores escritores precisam revisar seus textos.'}</b><small>{game.result === 'incorrect' && `A resposta correta é ${String.fromCharCode(65 + question.answer)}. `}{question.explanation}</small></span></div> : <p className="answer-hint"><span>↳</span> Escolha uma alternativa para responder</p>}
                {game.result && <button className="continue-button" type="button" onClick={game.continueGame}>{game.usedCount === questions.length ? 'Ver resultado' : 'Próxima rodada'} <span aria-hidden="true">→</span></button>}
              </div>
            )}
          </div>
        </section>
      )}
      <footer className="site-footer game-site-footer"><span>© 2026 {SITE_NAME}</span><a href="#/">Voltar ao início ↑</a></footer>
    </main>
  );
}
