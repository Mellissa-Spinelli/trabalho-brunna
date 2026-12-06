import { useEffect, useRef, useState } from 'react';
import AriranhaMascot from './AriranhaMascot.jsx';
import { INTRO_REPLAY_EVENT, PROJECT_MEMBERS, SCHOOL_NAME } from '../data/project.js';

const INTRO_STORAGE_KEY = 'canaa-theatre-intro-seen-v1';

const purpose = [
  'Nosso propósito é apresentar a vida e a trajetória de Graça Aranha, conhecer sua obra mais conhecida, Canaã, e compreender as transformações sociais e culturais que marcaram o Pré-Modernismo brasileiro.',
  'Ao longo desta experiência, vocês poderão explorar informações históricas, conhecer personagens, descobrir curiosidades e testar seus conhecimentos em uma roleta literária interativa.',
  'Mais do que responder perguntas, queremos despertar a curiosidade pela literatura e compreender as ideias que ajudaram a construir a história cultural do Brasil.',
];

function hasSeenIntro() {
  try {
    return window.localStorage.getItem(INTRO_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function rememberIntro() {
  try {
    window.localStorage.setItem(INTRO_STORAGE_KEY, 'true');
  } catch {
    // The presentation still works for this visit if storage is unavailable.
  }
}

export default function TheatreIntro() {
  const [visible, setVisible] = useState(() => !hasSeenIntro());
  const [step, setStep] = useState(0);
  const [opening, setOpening] = useState(false);
  const closeTimer = useRef(null);
  const firstAction = useRef(null);

  useEffect(() => {
    const replay = () => {
      window.clearTimeout(closeTimer.current);
      setStep(0);
      setOpening(false);
      setVisible(true);
    };
    window.addEventListener(INTRO_REPLAY_EVENT, replay);
    return () => {
      window.removeEventListener(INTRO_REPLAY_EVENT, replay);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstAction.current?.focus();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [visible, step]);

  useEffect(() => {
    if (!visible || opening) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Tab') {
        const actions = [...document.querySelectorAll('.theatre-intro button:not(:disabled)')];
        const first = actions[0];
        const last = actions[actions.length - 1];
        if (event.shiftKey && (document.activeElement === first || !document.querySelector('.theatre-intro')?.contains(document.activeElement))) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !document.querySelector('.theatre-intro')?.contains(document.activeElement))) {
          event.preventDefault();
          first?.focus();
        }
      } else if (event.key === 'Escape') {
        event.preventDefault();
        openCurtains();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        advance();
      } else if (event.key === 'ArrowLeft' && step > 0) {
        event.preventDefault();
        setStep((current) => Math.max(0, current - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, opening, step]);

  function openCurtains() {
    if (opening) return;
    rememberIntro();
    setOpening(true);
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1600;
    closeTimer.current = window.setTimeout(() => setVisible(false), duration);
  }

  function advance() {
    if (opening) return;
    if (step < 3) setStep((current) => current + 1);
    else openCurtains();
  }

  function skip() {
    setStep(3);
    openCurtains();
  }

  if (!visible) return null;

  return (
    <section className={`theatre-intro ${opening ? 'is-opening' : ''}`} role="dialog" aria-modal="true" aria-labelledby="intro-project-title">
      <div className="theatre-backdrop" aria-hidden="true" />
      <div className="theatre-curtains" aria-hidden="true"><span className="curtain-panel curtain-left" /><span className="curtain-panel curtain-right" /><span className="curtain-valance" /><span className="curtain-tassel tassel-left" /><span className="curtain-tassel tassel-right" /></div>
      <div className="theatre-content">
        <header className="intro-topline">
          <span className="intro-brand"><i aria-hidden="true">C</i> CANAÃ</span>
          <span>UM CADERNO DE LITERATURA BRASILEIRA</span>
          <button className="intro-skip" type="button" onClick={skip}>Pular apresentação <span aria-hidden="true">↗</span></button>
        </header>

      <div className="intro-stage">
        <div className="intro-portrait-wrap">
            <div className="intro-portrait-frame"><AriranhaMascot mood={step === 3 ? 'writing' : 'talking'} className="intro-character" /></div>
            <span className="intro-portrait-caption">GRAÇA ARIRANHA <i>·</i> O ESCRITOR DE CANAÃ</span>
          </div>

          <div className="intro-copy" key={step}>
            {step === 0 && (
              <div className="intro-slide slide-welcome">
                <p className="intro-overline">AS LUZES SE ACENDEM · O ESPETÁCULO VAI COMEÇAR</p>
                <h1 id="intro-project-title">Senhoras e senhores,<br /><em>sejam muito bem-vindos!</em></h1>
                <p className="intro-dialogue">Eu sou Graça Ariranha, seu anfitrião nesta viagem pela literatura brasileira.</p>
                <div className="intro-project-name">CANAÃ</div>
                <p className="intro-tagline">Entre palavras, ideias e transformações.</p>
                <p className="intro-description">Uma experiência literária sobre Graça Aranha e o Pré-Modernismo brasileiro.</p>
              </div>
            )}
            {step === 1 && (
              <div className="intro-slide slide-group">
                <p className="intro-overline">UMA APRESENTAÇÃO DA COMPANHIA</p>
                <h2 id="intro-project-title">Toda boa obra nasce <em>de muitas mãos.</em></h2>
                <p className="intro-dialogue">Mas uma boa obra nunca nasce de uma única mão. Este projeto foi construído por um grupo de estudantes que se reuniu para explorar a literatura brasileira. Permitam-me apresentar meus companheiros desta jornada!</p>
                <ul className="intro-members">{PROJECT_MEMBERS.map((name) => <li key={name}>{name}</li>)}</ul>
              </div>
            )}
            {step === 2 && (
              <div className="intro-slide slide-school">
                <p className="intro-overline">UMA JORNADA DE LEITURA E DESCOBERTA</p>
                <h2 id="intro-project-title">Uma realização do<br /><em>{SCHOOL_NAME}.</em></h2>
                <p className="intro-dialogue">Um projeto escolar dedicado ao estudo da literatura brasileira, desenvolvido pelos estudantes do Colégio Estadual Vinícius de Morais.</p>
                <div className="intro-school-seal" aria-hidden="true"><span>CV</span><small>LITERATURA<br />BRASILEIRA</small></div>
              </div>
            )}
            {step === 3 && (
              <div className="intro-slide slide-purpose">
                <p className="intro-overline">O PROPÓSITO DESTA VIAGEM</p>
                <h2 id="intro-project-title">Uma obra, um tempo,<br /><em>muitas ideias para descobrir.</em></h2>
                <div className="intro-purpose-copy">{purpose.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              </div>
            )}

            <div className="intro-controls">
              <div className="intro-progress" aria-label={`Etapa ${step + 1} de 4`}>
                {[0, 1, 2, 3].map((item) => <button className={step === item ? 'is-active' : item < step ? 'is-complete' : ''} type="button" key={item} onClick={() => !opening && setStep(item)} aria-label={`Ir para etapa ${item + 1}`} aria-current={step === item ? 'step' : undefined} />)}
                <span>0{step + 1} <i>/ 04</i></span>
              </div>
              <div className="intro-buttons">
                {step > 0 && <button className="intro-back" type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={opening}><span aria-hidden="true">←</span> VOLTAR</button>}
                <button className="intro-next" type="button" ref={firstAction} onClick={advance} disabled={opening}>
                  {step === 0 ? 'CLIQUE PARA INICIAR A APRESENTAÇÃO' : step === 3 ? 'ABRIR AS CORTINAS' : 'CONTINUAR'} <span aria-hidden="true">{step === 3 ? '↗' : '→'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <footer className="intro-footer"><span>{SCHOOL_NAME}</span><span>UMA PRODUÇÃO LITERÁRIA · 2026</span></footer>
      </div>
    </section>
  );
}
