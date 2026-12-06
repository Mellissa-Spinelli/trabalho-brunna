import { SITE_NAME } from '../data/site.js';

const sections = [
  ['escritor', 'O escritor'],
  ['canaa', 'Canaã'],
  ['contexto', 'Contexto'],
  ['curiosidades', 'Curiosidades'],
];

export default function SiteHeader({ isGame }) {
  return (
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
  );
}
