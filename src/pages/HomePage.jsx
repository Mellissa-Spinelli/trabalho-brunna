import { useEffect } from 'react';
import { SITE_NAME } from '../data/site.js';
import { requestTheatreReplay } from '../data/project.js';

const quickLinks = [
  { number: '01', icon: '✒', title: 'O escritor', text: 'Conheça a vida e a trajetória de Graça Aranha.', href: '#escritor' },
  { number: '02', icon: '▤', title: 'A obra', text: 'Explore os personagens e as ideias de Canaã.', href: '#canaa' },
  { number: '03', icon: '◷', title: 'História', text: 'Entenda o Brasil do início do século XX.', href: '#contexto' },
  { number: '04', icon: '✳', title: 'Desafio', text: 'Teste seus conhecimentos na roleta literária.', href: '#/jogo' },
];

const timeline = [
  { year: '1888', title: 'Abolição da escravidão', text: 'A Lei Áurea encerrou legalmente a escravidão no Brasil. A população negra continuou a enfrentar desigualdade, preconceito e exclusão social.' },
  { year: '1889', title: 'Proclamação da República', text: 'O país deixou de ser uma monarquia e passou a adotar o regime republicano, em meio a transformações políticas e institucionais.' },
  { year: 'Virada do século', title: 'Imigração', text: 'Grandes contingentes de imigrantes, sobretudo europeus, participaram da formação econômica, social e cultural de diferentes regiões.' },
  { year: '1902', title: 'Publicação de Canaã', text: 'Graça Aranha publicou seu romance mais conhecido, que aborda imigração e conflitos ligados à formação da sociedade brasileira.' },
  { year: '1902–1922', title: 'Pré-Modernismo', text: 'Um período de transição literária atento à realidade brasileira, aos problemas sociais e às contradições nacionais.' },
  { year: '1922', title: 'Semana de Arte Moderna', text: 'Em São Paulo, artistas questionaram padrões tradicionais e propuseram novas formas de expressão para a arte brasileira.' },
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
  'O Pré-Modernismo é chamado de transição por reunir traços tradicionais e preocupações que seriam aprofundadas pelo Modernismo.',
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
          <p className="eyebrow"><span className="eyebrow-dot" /> CADERNO DE LITERATURA · BRASIL, 1902</p>
          <p className="hero-overline">Entre palavras, ideias<br />e transformações.</p>
          <h1>{SITE_NAME}</h1>
          <p className="hero-description">Bem-vindo a uma viagem pela literatura brasileira. Conheça Graça Aranha, explore os temas de <em>Canaã</em> e compreenda o Pré-Modernismo. Descubra ideias, personagens e conflitos que ajudam a pensar a sociedade brasileira — e, ao final, teste seus conhecimentos em uma roleta com 20 perguntas.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#escritor">Explorar o universo literário <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#/jogo">Girar a roleta <span aria-hidden="true">→</span></a>
            <button className="text-link intro-replay-trigger" type="button" onClick={requestTheatreReplay}>Rever apresentação <span aria-hidden="true">↻</span></button>
          </div>
          <div className="hero-note"><span aria-hidden="true">✳</span><span>Uma leitura sobre encontros, conflitos e a sociedade brasileira.</span></div>
        </div>
        <div className="hero-art" aria-label="Ariranha, personagem literária fictícia que acolhe as visitas do CANAÃ">
          <div className="hero-art-frame"><img src="./images/ariranha.jpg" alt="Ariranha, uma lontra de terno antigo com livro e caneta-tinteiro" /></div>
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
              <span className="quick-number">{item.number}</span><span className="quick-icon" aria-hidden="true">{item.icon}</span>
              <h2>{item.title}</h2><p>{item.text}</p><span className="quick-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="content-section biography-section" id="escritor">
        <div className="container section-grid">
          <div className="section-label"><span>01</span><i /> O ESCRITOR</div>
          <div className="section-body">
            <p className="eyebrow dark-eyebrow">UMA VIDA ENTRE O BRASIL E O MUNDO</p>
            <h2>Graça Aranha:<br /><em>um escritor entre culturas e ideias.</em></h2>
            <div className="bio-layout">
              <div className="prose">
                <p>José Pereira da Graça Aranha nasceu em 21 de junho de 1868, em São Luís, no Maranhão. Escritor, diplomata e nome importante da transição entre o século XIX e o Modernismo, formou-se em Direito e exerceu a magistratura no Espírito Santo.</p>
                <p>Em 1902, publicou <em>Canaã</em>, romance que discute imigração, preconceito, diferenças culturais e conflitos sociais. Em 1922, participou da Semana de Arte Moderna em São Paulo e realizou a conferência de abertura.</p>
                <p>Foi um dos fundadores da Academia Brasileira de Letras. Mais tarde, defendeu a renovação da literatura e rompeu com a instituição. Morreu em 26 de janeiro de 1931, no Rio de Janeiro.</p>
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
          <div className="section-label"><span>02</span><i /> A OBRA</div>
          <div className="section-body">
            <p className="eyebrow dark-eyebrow">ROMANCE · 1902</p>
            <h2><em>Canaã:</em> a busca por<br />uma sociedade ideal.</h2>
            <p className="section-lede">A experiência de imigrantes alemães no Espírito Santo se torna ponto de partida para pensar a formação do Brasil, a convivência entre culturas e os conflitos sociais.</p>
            <div className="character-grid">
              <article className="character-card milkau-card"><span className="character-index">01 / HUMANISMO</span><h3>Milkau</h3><p>Representa uma visão humanista. Defende fraternidade, igualdade, integração cultural e a possibilidade de convivência entre diferentes povos.</p><div className="character-tags"><span>Fraternidade</span><span>Igualdade</span><span>Convivência</span></div></article>
              <article className="character-card lentz-card"><span className="character-index">02 / HIERARQUIA</span><h3>Lentz</h3><p>Expressa ideias de superioridade racial, hierarquia entre os povos e dominação dos considerados mais fortes. Sua visão permite discutir criticamente o racismo.</p><div className="character-tags"><span>Preconceito</span><span>Dominação</span><span>Crítica</span></div></article>
            </div>
            <div className="comparison-wrap"><h3>Dois olhares em conflito</h3><div className="comparison-table" role="table" aria-label="Comparação entre Milkau e Lentz"><div role="row"><b role="columnheader">MILKAU</b><b role="columnheader">LENTZ</b></div><div role="row"><span role="cell">Humanismo e fraternidade</span><span role="cell">Superioridade racial</span></div><div role="row"><span role="cell">Igualdade entre pessoas</span><span role="cell">Hierarquia entre povos</span></div><div role="row"><span role="cell">Integração cultural</span><span role="cell">Dominação e preconceito</span></div><div role="row"><span role="cell">Convivência humana</span><span role="cell">Força como princípio social</span></div></div></div>
            <aside className="meaning-note"><span aria-hidden="true">❧</span><p><b>O sentido do título.</b> Na tradição bíblica, Canaã é a terra prometida. No romance, o nome evoca a esperança de encontrar ou construir uma sociedade ideal, com novas possibilidades de convivência.</p></aside>
          </div>
        </div>
      </section>

      <section className="content-section history-section" id="contexto">
        <div className="container section-grid">
          <div className="section-label"><span>03</span><i /> CONTEXTO HISTÓRICO</div>
          <div className="section-body">
            <p className="eyebrow dark-eyebrow">O BRASIL EM TRANSFORMAÇÃO</p>
            <h2>Uma época de mudanças<br /><em>e contradições.</em></h2>
            <p className="section-lede">Entre o fim do século XIX e as primeiras décadas do século XX, transformações sociais, políticas e econômicas atravessaram o país e também a literatura.</p>
            <div className="timeline">
              {timeline.map((event, index) => <article className="timeline-item" key={event.year}><div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div><div className="timeline-copy"><time>{event.year}</time><h3>{event.title}</h3><p>{event.text}</p></div></article>)}
            </div>
            <h3 className="subsection-title">Traços do Pré-Modernismo</h3>
            <div className="characteristics-grid">{characteristics.map((item, index) => <div className="characteristic-card" key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></div>)}</div>
            <aside className="editorial-note"><b>Uma observação</b><p>O Pré-Modernismo não foi uma escola literária homogênea. Foi um período de transição que reuniu diferentes autores e formas de abordar a realidade brasileira.</p></aside>
          </div>
        </div>
      </section>

      <section className="content-section curiosities-section" id="curiosidades">
        <div className="container section-grid">
          <div className="section-label"><span>04</span><i /> CURIOSIDADES</div>
          <div className="section-body">
            <p className="eyebrow dark-eyebrow">NOTAS À MARGEM</p><h2>Você <em>sabia?</em></h2>
            <div className="curiosity-grid">{curiosities.map((item, index) => <details className="curiosity-card" key={item}><summary><span>{String(index + 1).padStart(2, '0')}</span><b>{curiosityTitles[index]}</b><i aria-hidden="true">+</i></summary><p>{item}</p></details>)}</div>
            <h3 className="subsection-title glossary-title">Pequeno glossário</h3>
            <div className="glossary-grid">{glossary.map(([term, definition]) => <article className="glossary-card" key={term}><h4>{term}</h4><p>{definition}</p></article>)}</div>
          </div>
        </div>
      </section>

      <section className="challenge-band">
        <div className="container challenge-inner"><div><p className="eyebrow">05 · SUA VEZ</p><h2>O que ficou<br /><em>na memória?</em></h2><p>Vinte perguntas para percorrer as ideias, os personagens e o tempo de <em>Canaã</em>.</p></div><a className="button button-paper" href="#/jogo">Ir para a roleta literária <span aria-hidden="true">↗</span></a><span className="challenge-ornament" aria-hidden="true">❧</span></div>
      </section>
      <footer className="site-footer container"><span>© 2026 CANAÃ · Projeto escolar de Literatura Brasileira</span><span>Ariranha é uma personagem ficcional, criada para este projeto e inspirada na ariranha brasileira.</span><a href="#inicio">Voltar ao início ↑</a></footer>
    </main>
  );
}
