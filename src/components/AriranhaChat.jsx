import { useEffect, useRef, useState } from 'react';
import AriranhaMascot from './AriranhaMascot.jsx';

const welcome = 'Que bom receber uma visita! Vamos conversar sobre literatura, imigração e as ideias que atravessam Canaã.';

const contextualNotes = {
  escritor: 'Uma curiosidade: Graça Aranha também construiu carreira diplomática. O contato com outras culturas marcou sua trajetória intelectual.',
  canaa: 'Milkau e Lentz representam visões bem diferentes sobre a sociedade. Quer comparar as ideias dos dois?',
  contexto: 'O Brasil de 1902 era uma república recente, atravessada por mudanças e desigualdades profundas.',
  curiosidades: 'Entre uma página e outra, sempre há uma boa descoberta. Qual destas curiosidades chamou sua atenção?',
  jogo: 'Vamos testar seus conhecimentos? Prometo não julgar suas respostas: até escritor revisa o próprio texto.',
};

const answers = [
  { match: /graca aranha|autor|escritor|biografia|diplomat/, text: 'Graça Aranha (José Pereira da Graça Aranha) nasceu em São Luís, em 1868. Foi escritor, diplomata e um dos fundadores da Academia Brasileira de Letras. Publicou Canaã em 1902 e participou da Semana de Arte Moderna de 1922.' },
  { match: /milkau|lentz|personagem/, text: 'Milkau expressa uma visão humanista, ligada à fraternidade e à convivência entre povos. Lentz defende hierarquias raciais e dominação. O contraste permite discutir criticamente preconceito e desigualdade.' },
  { match: /canaa|romance|livro|obra/, text: 'Publicado em 1902, Canaã acompanha imigrantes alemães no Espírito Santo e aborda imigração, preconceito, diferenças culturais e conflitos sociais. Milkau e Lentz debatem que sociedade poderia ser construída no Brasil.' },
  { match: /pre modernismo|modernismo|transicao/, text: 'O Pré-Modernismo é um período de transição, não uma escola homogênea. Reúne autores que voltaram a atenção para a realidade brasileira, as desigualdades e os problemas nacionais.' },
  { match: /imigr|alem|espirito santo/, text: 'Em Canaã, a experiência de imigrantes alemães no Espírito Santo serve de ponto de partida para pensar a formação do Brasil, o encontro entre culturas e os conflitos da sociedade.' },
  { match: /semana|1922|arte moderna/, text: 'Graça Aranha participou da Semana de Arte Moderna de 1922, em São Paulo, onde apresentou a conferência de abertura, “A emoção estética na arte moderna”.' },
  { match: /abl|academia brasileira/, text: 'Graça Aranha foi um dos fundadores da Academia Brasileira de Letras, criada em 1897. Mais tarde, defendeu a renovação literária e rompeu com a instituição.' },
  { match: /eugenia|racismo|hierarquia|preconceito/, text: 'O glossário do site define eugenia como um conjunto de ideias pseudocientíficas usado para classificar e hierarquizar pessoas, justificando racismo e discriminação. Em Canaã, essas ideias podem ser examinadas criticamente.' },
  { match: /glossario|humanismo|identidade nacional/, text: 'O pequeno glossário explica termos como humanismo, imigração, identidade nacional, eugenia e Pré-Modernismo. Você pode encontrá-lo na seção “Curiosidades”.' },
];

function answerFor(question) {
  const normalized = question.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return answers.find(({ match }) => match.test(normalized))?.text
    ?? 'Boa pergunta! Posso conversar sobre a vida de Graça Aranha, o romance Canaã, Milkau e Lentz, a imigração, o Pré-Modernismo e o contexto histórico. O que você gostaria de descobrir?';
}

export default function AriranhaChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [stage, setStage] = useState('idle');
  const [context, setContext] = useState('');
  const [activeSection, setActiveSection] = useState('');
  const timer = useRef([]);
  const feed = useRef(null);

  useEffect(() => {
    const sections = ['escritor', 'canaa', 'contexto', 'curiosidades'];
    const nodes = sections.map((id) => document.getElementById(id)).filter(Boolean);
    if (!nodes.length) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.15, 0.4] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (feed.current) feed.current.scrollTop = feed.current.scrollHeight;
  }, [messages, stage, open]);

  useEffect(() => () => timer.current.forEach(window.clearTimeout), []);

  function openChat() {
    if (!messages.length) {
      const hash = window.location.hash;
      const section = hash.match(/^#(?:\/secao\/)?(escritor|canaa|contexto|curiosidades)$/)?.[1]
        ?? (hash === '#/jogo' ? 'jogo' : activeSection);
      setContext(contextualNotes[section] ?? welcome);
    }
    setOpen(true);
  }

  function submit(event) {
    event.preventDefault();
    const question = message.trim();
    if (!question || stage !== 'idle') return;
    setMessages((current) => [...current, { from: 'student', text: question }]);
    setMessage('');
    setStage('thinking');
    timer.current.push(window.setTimeout(() => setStage('writing'), 850));
    timer.current.push(window.setTimeout(() => {
      setMessages((current) => [...current, { from: 'ariranha', text: answerFor(question) }]);
      setStage('talking');
      timer.current.push(window.setTimeout(() => setStage('idle'), 4500));
    }, 2250));
  }

  return (
    <aside className={`ariranha-chat ${open ? 'is-open' : ''}`} aria-label="Conversa com a Ariranha">
      {open && (
        <section className="chat-window" aria-label="Chat literário">
          <header className="chat-header">
            <AriranhaMascot mood={stage} compact />
            <div><strong>ARIRANHA</strong><span>O ESCRITOR DE CANAÃ</span><small>Seu companheiro de descobertas literárias.</small></div>
            <button className="chat-close" type="button" onClick={() => setOpen(false)} aria-label="Fechar conversa">×</button>
          </header>
          <div className="chat-messages" ref={feed} aria-live="polite" aria-relevant="additions text">
            {context && <p className="chat-note">{context}</p>}
            {!messages.length && <p className="chat-greeting">Uma boa pergunta costuma render uma boa conversa. O que você quer descobrir?</p>}
            {messages.map((item, index) => <p className={`chat-message ${item.from}`} key={`${item.from}-${index}`}>{item.text}</p>)}
            {stage !== 'idle' && (
              <div className={`chat-thinking stage-${stage}`} role="status">
                <AriranhaMascot mood={stage} compact />
                <span>{stage === 'thinking' ? 'Deixe-me pensar um instante...' : stage === 'writing' ? 'Organizando as ideias na página…' : 'Uma boa pergunta!'}</span>
                {stage !== 'talking' && <i className="thinking-dots"><b /><b /><b /></i>}
              </div>
            )}
          </div>
          <form className="chat-form" onSubmit={submit}>
            <label className="sr-only" htmlFor="ariranha-question">Escreva sua pergunta literária</label>
            <input id="ariranha-question" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Pergunte sobre Canaã…" maxLength={300} disabled={stage !== 'idle'} />
            <button type="submit" disabled={!message.trim() || stage !== 'idle'} aria-label="Enviar pergunta">↗</button>
          </form>
          <p className="chat-disclaimer">Respostas baseadas no conteúdo deste caderno literário.</p>
        </section>
      )}
      <button className="chat-launcher" type="button" onClick={() => (open ? setOpen(false) : openChat())} aria-expanded={open} aria-label={open ? 'Fechar conversa com a Ariranha' : 'Conversar com a Ariranha'}>
        {open ? <span className="launcher-close" aria-hidden="true">×</span> : <><AriranhaMascot mood={stage} compact /><span className="launcher-label">Fale com a Ariranha</span></>}
      </button>
    </aside>
  );
}
