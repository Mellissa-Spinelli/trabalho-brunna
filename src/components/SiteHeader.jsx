import { SITE_NAME } from '../data/site.js';
import { PROJECT_MEMBERS, SCHOOL_NAME } from '../data/project.js';

const sections = [
  ['escritor', 'O escritor'],
  ['canaa', 'Canaã'],
  ['contexto', 'Contexto'],
  ['curiosidades', 'Curiosidades'],
];

export default function SiteHeader({ isGame }) {
  return (
    <div className="project-masthead">
      <aside className="project-credits" aria-label="Créditos do projeto">
        <div className="project-credits-inner">
          <span className="project-credits-label">PROJETO DESENVOLVIDO POR:</span>
          <span className="project-credits-names">{PROJECT_MEMBERS.join(' · ')}</span>
          <strong className="project-credits-school">{SCHOOL_NAME}</strong>
        </div>
      </aside>
      <header className="site-header">
        <a className="brand" href="#/" aria-label={`${SITE_NAME}, página inicial`}>
          <span className="brand-mark" aria-hidden="true">C</span>
          <span className="brand-name">{SITE_NAME}<small>ENTRE PALAVRAS E IDEIAS</small></span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a className={!isGame ? 'nav-link is-active' : 'nav-link'} href="#/">Início</a>
          {sections.map(([id, label]) => (
            <a className="nav-link" href={isGame ? `#/secao/${id}` : `#${id}`} key={id}>{label}</a>
          ))}
          <a className={isGame ? 'nav-link is-active' : 'nav-link'} href="#/jogo">Roleta</a>
        </nav>
        <a className="header-cta" href="#/jogo">Girar a roleta <span aria-hidden="true">↗</span></a>
      </header>
    </div>
  );
}
