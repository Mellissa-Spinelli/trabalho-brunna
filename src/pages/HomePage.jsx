import { useEffect } from 'react';
import { SITE_NAME } from '../data/site.js';
import { requestTheatreReplay } from '../data/project.js';
import AriranhaMascot from '../components/AriranhaMascot.jsx';

const quickLinks = [
  { number: '01', icon: 'portrait', title: 'Vida e obra', text: 'A trajetória de Graça Aranha.', href: '#escritor' },
  { number: '02', icon: 'book', title: 'Canaã', text: 'Personagens e ideias do romance.', href: '#canaa' },
  { number: '03', icon: 'timeline', title: 'Brasil, 1902', text: 'O contexto histórico da narrativa.', href: '#contexto' },
  { number: '04', icon: 'questions', title: 'Questões', text: 'Vinte perguntas sobre o conteúdo.', href: '#/jogo' },
];

function EditorialIcon({ name }) {
  const paths = {
    portrait: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.4 3.1-5 7-5s6.2 1.6 7 5" /></>,
    book: <><path d="M3.5 5.5c3.2-1.2 6-.7 8.5 1.4v12c-2.5-2.1-5.3-2.6-8.5-1.4z" /><path d="M20.5 5.5c-3.2-1.2-6-.7-8.5 1.4v12c2.5-2.1 5.3-2.6 8.5-1.4z" /></>,
    timeline: <><path d="M4 5h16M4 12h16M4 19h16" /><circle cx="8" cy="5" r="1.5" /><circle cx="15" cy="12" r="1.5" /><circle cx="10" cy="19" r="1.5" /></>,
    questions: <><path d="M5 4.5h14v15H5z" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
  };
  return <svg className="quick-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const timeline = [
  { year: '1888', title: 'Abolição da escravidão', text: 'A Lei Áurea aboliu legalmente a escravidão. A liberdade não eliminou a desigualdade nem o racismo que atingiam a população negra.' },
  { year: '1889', title: 'Proclamação da República', text: 'Com o fim da monarquia, o Brasil passou a ser uma república. O novo regime também enfrentou disputas políticas e sociais.' },
  { year: 'Fim do século XIX', title: 'Imigração', text: 'A chegada de imigrantes, inclusive alemães ao Espírito Santo, transformou a vida das regiões de colonização.' },
  { year: '1902', title: 'Publicação de Canaã', text: 'Graça Aranha publicou o romance que põe em debate imigração, racismo, relações de poder e formação do país.' },
  { year: 'Início do século XX', title: 'Pré-Modernismo', text: 'Autores de estilos diversos voltaram a atenção para as tensões e desigualdades da sociedade brasileira.' },
  { year: '1922', title: 'Semana de Arte Moderna', text: 'Em São Paulo, artistas defenderam novas formas de criação. Graça Aranha participou da abertura do evento.' },
];

const characteristics = [
  'Denúncia das desigualdades sociais', 'Valorização da realidade brasileira', 'Crítica aos problemas nacionais',
  'Atenção às diferenças regionais', 'Reflexões sobre a identidade brasileira', 'Encontro entre formas tradicionais e novas propostas',
];

const curiosities = [
  'Graça Aranha foi um dos fundadores da Academia Brasileira de Letras, criada em 1897.',
  'Canaã saiu em 1902 e se tornou uma referência importante para os estudos do Pré-Modernismo.',
  'Na abertura da Semana de Arte Moderna, em 1922, Graça Aranha apresentou a conferência “A emoção estética na arte moderna”.',
  'A carreira diplomática levou o escritor a conhecer diferentes sociedades e culturas.',
  'Em Canaã, Milkau e Lentz colocam em debate visões distintas de sociedade.',
  'O termo Pré-Modernismo reúne autores diferentes; não designa uma escola literária com programa único.',
];

const curiosityTitles = [
  'Um dos fundadores da ABL', 'Um romance de 1902', 'A abertura da Semana de 22',
  'Uma carreira diplomática', 'Dois olhares em Canaã', 'Um período de transição',
];

const glossary = [
  ['Pré-Modernismo', 'Período de transição da literatura brasileira, marcado pela crítica social e pela representação dos problemas nacionais.'],
  ['Humanismo', 'Visão que valoriza a dignidade humana, a igualdade e a convivência entre as pessoas.'],
  ['Imigração', 'Deslocamento de pessoas para outro país, muitas vezes em busca de condições de vida ou oportunidades.'],
  ['Identidade nacional', 'Conjunto de elementos históricos, culturais e sociais que contribuem para a formação da identidade de um país.'],
  ['Eugenia', 'Conjunto de ideias pseudocientíficas que pretendia classificar e hierarquizar seres humanos, usado para justificar racismo e discriminação.'],
];

export default function HomePage() {
  useEffect(() => {
    const section = window.location.hash.match(/^#\/secao\/(.+)$/)?.[1];
    if (!section) return;
    const frame = window.requestAnimationFrame(() => {
      window.history.replaceState(null, '', `#${section}`);
      document.getElementById(section)?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <main className="home-page">
      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> LITERATURA BRASILEIRA · 1902</p>
          <p className="hero-overline">Entre palavras, ideias<br />e transformações.</p>
          <h1>{SITE_NAME}</h1>
          <p className="hero-description">Leia sobre Graça Aranha, os conflitos de <em>Canaã</em> e o Brasil do início do século XX. Ao final, há vinte questões sobre os temas apresentados.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#escritor">Conhecer o autor <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#/jogo">Girar a roleta <span aria-hidden="true">→</span></a>
            <button className="text-link intro-replay-trigger" type="button" onClick={requestTheatreReplay}>Rever apresentação <span aria-hidden="true">↻</span></button>
          </div>
          <div className="hero-note"><span aria-hidden="true">—</span><span>Romance, imigração e sociedade brasileira.</span></div>
        </div>
        <div className="hero-art" aria-label="Ariranha, personagem literária fictícia que acolhe as visitas do CANAÃ">
          <div className="hero-art-frame"><AriranhaMascot mood="idle" className="hero-mascot" /></div>
          <span className="art-caption">ARIRANHA <i>·</i> O ESCRITOR DE CANAÃ</span>
          <span className="art-seal" aria-hidden="true">C<br /><small>1902</small></span>
          <span className="art-leaf leaf-one" aria-hidden="true">❧</span>
          <span className="art-leaf leaf-two" aria-hidden="true">❧</span>
          <span className="art-edition">CADERNO<br />Nº 01</span>
        </div>
        <a className="scroll-cue" href="#percursos"><span /> ABRA ESTE CADERNO</a>
      </section>

      <section className="quick-section" id="percursos" aria-label="Explore o conteúdo">
        <div className="container quick-grid">
          {quickLinks.map((item) => (
            <a className="quick-card" href={item.href} key={item.number}>
              <span className="quick-number">{item.number}</span><span className="quick-icon"><EditorialIcon name={item.icon} /></span>
              <h2>{item.title}</h2><p>{item.text}</p><span className="quick-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="content-section biography-section" id="escritor">
        <div className="container section-grid">
          <div className="section-label"><span>01</span><i /> GRAÇA ARANHA</div>
          <div className="section-body">
            <p className="eyebrow dark-eyebrow">TRAJETÓRIA INTELECTUAL</p>
            <h2>Graça Aranha:<br /><em>escritor e diplomata.</em></h2>
            <div className="bio-layout">
              <div className="prose">
                <p>José Pereira da Graça Aranha nasceu em São Luís, em 1868. Formou-se em Direito e trabalhou como juiz no Espírito Santo antes de seguir a carreira diplomática.</p>
                <p>Seu romance <em>Canaã</em> saiu em 1902. Em 1922, participou da Semana de Arte Moderna e fez a conferência de abertura. Foi também um dos fundadores da Academia Brasileira de Letras, da qual se desligou em 1924 ao defender mudanças na literatura.</p>
                <p>Morreu no Rio de Janeiro, em 1931.</p>
                <a className="source-link" href="https://www.academia.org.br/academicos/graca-aranha/biografia" target="_blank" rel="noreferrer">Biografia · Academia Brasileira de Letras ↗</a>
              </div>
              <ol className="bio-facts" aria-label="Linha do tempo biográfica">
                <li><b>1868</b><span>Nascimento em São Luís, Maranhão</span></li>
                <li><b>Direito</b><span>Formação e magistratura</span></li>
                <li><b>Diplomacia</b><span>Carreira e contato com outras culturas</span></li>
                <li><b>1902</b><span>Publicação de <em>Canaã</em></span></li>
                <li><b>1922</b><span>Semana de Arte Moderna</span></li>
                <li><b>1931</b><span>Falecimento no Rio de Janeiro</span></li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section book-section" id="canaa">
        <div className="container section-grid">
          <div className="section-label"><span>02</span><i /> O ROMANCE</div>
          <div className="section-body">
            <p className="eyebrow dark-eyebrow">ROMANCE · 1902</p>
            <h2><em>“o limite de dois mundos</em><br />que se tocavam”</h2>
            <p className="literary-source">ARANHA, Graça. <em>Canaã</em>. 11. ed. Rio de Janeiro: Briguiet, 1959, p. 28. <a href="https://www.scielo.br/j/tem/a/pRjWmLmGFr5mptrzfFjrYnG/?lang=pt" target="_blank" rel="noreferrer">Referência da passagem ↗</a></p>
            <p className="section-lede">O romance acompanha Milkau e Lentz, imigrantes alemães no Espírito Santo. As conversas entre eles expõem ideias opostas sobre imigração, racismo, trabalho e futuro do país.</p>
            <div className="character-grid">
              <article className="character-card milkau-card"><span className="character-index">01 / HUMANISMO</span><h3>Milkau</h3><p>Representa uma visão humanista. Defende fraternidade, igualdade, integração cultural e a possibilidade de convivência entre diferentes povos.</p><div className="character-tags"><span>Fraternidade</span><span>Igualdade</span><span>Convivência</span></div></article>
              <article className="character-card lentz-card"><span className="character-index">02 / HIERARQUIA</span><h3>Lentz</h3><p>Expressa ideias de superioridade racial, hierarquia entre os povos e dominação dos considerados mais fortes. Sua visão permite discutir criticamente o racismo.</p><div className="character-tags"><span>Preconceito</span><span>Dominação</span><span>Crítica</span></div></article>
            </div>
            <div className="comparison-wrap"><h3>Dois olhares em conflito</h3><div className="comparison-table" role="table" aria-label="Comparação entre Milkau e Lentz"><div role="row"><b role="columnheader">MILKAU</b><b role="columnheader">LENTZ</b></div><div role="row"><span role="cell">Humanismo e fraternidade</span><span role="cell">Superioridade racial</span></div><div role="row"><span role="cell">Igualdade entre pessoas</span><span role="cell">Hierarquia entre povos</span></div><div role="row"><span role="cell">Integração cultural</span><span role="cell">Dominação e preconceito</span></div><div role="row"><span role="cell">Convivência humana</span><span role="cell">Força como princípio social</span></div></div></div>
            <aside className="meaning-note"><span className="note-rule" aria-hidden="true" /><p><b>O título.</b> Canaã é a terra prometida na tradição bíblica. No romance, a imagem da terra desejada acompanha o debate sobre que sociedade poderia se formar no Brasil.</p></aside>
          </div>
        </div>
      </section>

      <section className="content-section history-section" id="contexto">
        <div className="container section-grid">
          <div className="section-label"><span>03</span><i /> CONTEXTO</div>
          <div className="section-body">
            <p className="eyebrow dark-eyebrow">O BRASIL NO TEMPO DO ROMANCE</p>
            <h2><em>“o futuro não entenderá</em><br />o passado”</h2>
            <p className="literary-source">ARANHA, Graça. <em>Canaã</em>. 11. ed. Rio de Janeiro: Briguiet, 1959, p. 37. <a href="https://www.scielo.br/j/tem/a/pRjWmLmGFr5mptrzfFjrYnG/?lang=pt" target="_blank" rel="noreferrer">Referência da passagem ↗</a></p>
            <p className="section-lede">Publicado no começo da República, <em>Canaã</em> trata de mudanças que ainda marcavam o país depois da Abolição: imigração, trabalho, racismo e disputa por terra.</p>
            <div className="timeline">
              {timeline.map((event, index) => <article className="timeline-item" key={event.year}><div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div><div className="timeline-copy"><time>{event.year}</time><h3>{event.title}</h3><p>{event.text}</p></div></article>)}
            </div>
            <h3 className="subsection-title">Temas que chegam à literatura</h3>
            <div className="characteristics-grid">{characteristics.map((item, index) => <div className="characteristic-card" key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></div>)}</div>
            <aside className="editorial-note"><b>Uma observação</b><p>O Pré-Modernismo não foi uma escola literária homogênea. Foi um período de transição que reuniu diferentes autores e formas de abordar a realidade brasileira.</p></aside>
          </div>
        </div>
      </section>

      <section className="content-section curiosities-section" id="curiosidades">
        <div className="container section-grid">
          <div className="section-label"><span>04</span><i /> NOTAS DE LEITURA</div>
          <div className="section-body">
            <p className="eyebrow dark-eyebrow">NOTAS DE LEITURA</p><h2>Fatos e <em>termos.</em></h2>
            <div className="curiosity-grid">{curiosities.map((item, index) => <details className="curiosity-card" key={item}><summary><span>{String(index + 1).padStart(2, '0')}</span><b>{curiosityTitles[index]}</b><i aria-hidden="true">+</i></summary><p>{item}</p></details>)}</div>
            <h3 className="subsection-title glossary-title">Glossário</h3>
            <div className="glossary-grid">{glossary.map(([term, definition]) => <article className="glossary-card" key={term}><h4>{term}</h4><p>{definition}</p></article>)}</div>
          </div>
        </div>
      </section>

      <section className="challenge-band">
        <div className="container challenge-inner"><div><p className="eyebrow">05 · QUESTÕES</p><h2>Leia. Pense.<br /><em>Responda.</em></h2><p>Vinte questões sobre Graça Aranha, <em>Canaã</em> e o contexto histórico.</p></div><a className="button button-paper" href="#/jogo">Acessar as questões <span aria-hidden="true">↗</span></a><span className="challenge-ornament" aria-hidden="true">—</span></div>
      </section>
      <footer className="site-footer container"><span>© 2026 CANAÃ · Projeto escolar de Literatura Brasileira</span><span>Ariranha é uma personagem ficcional, criada para este projeto e inspirada na ariranha brasileira.</span><a href="#inicio">Voltar ao início ↑</a></footer>
    </main>
  );
}

