import { useEffect } from 'react';
import { SITE_NAME } from '../data/site.js';
import { requestTheatreReplay } from '../data/project.js';
import AriranhaMascot from '../components/AriranhaMascot.jsx';

const quickLinks = [
  { number: '01', icon: 'portrait', title: 'Vida e obra', text: 'A trajetÃ³ria de GraÃ§a Aranha.', href: '#escritor' },
  { number: '02', icon: 'book', title: 'CanaÃ£', text: 'Personagens e ideias do romance.', href: '#canaa' },
  { number: '03', icon: 'timeline', title: 'Brasil, 1902', text: 'O contexto histÃ³rico da narrativa.', href: '#contexto' },
  { number: '04', icon: 'questions', title: 'QuestÃµes', text: 'Vinte perguntas sobre o conteÃºdo.', href: '#/jogo' },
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
  { year: '1888', title: 'AboliÃ§Ã£o da escravidÃ£o', text: 'A Lei Ãurea aboliu legalmente a escravidÃ£o. A liberdade nÃ£o eliminou a desigualdade nem o racismo que atingiam a populaÃ§Ã£o negra.' },
  { year: '1889', title: 'ProclamaÃ§Ã£o da RepÃºblica', text: 'Com o fim da monarquia, o Brasil passou a ser uma repÃºblica. O novo regime tambÃ©m enfrentou disputas polÃ­ticas e sociais.' },
  { year: 'Fim do sÃ©culo XIX', title: 'ImigraÃ§Ã£o', text: 'A chegada de imigrantes, inclusive alemÃ£es ao EspÃ­rito Santo, transformou a vida das regiÃµes de colonizaÃ§Ã£o.' },
  { year: '1902', title: 'PublicaÃ§Ã£o de CanaÃ£', text: 'GraÃ§a Aranha publicou o romance que pÃµe em debate imigraÃ§Ã£o, racismo, relaÃ§Ãµes de poder e formaÃ§Ã£o do paÃ­s.' },
  { year: 'InÃ­cio do sÃ©culo XX', title: 'PrÃ©-Modernismo', text: 'Autores de estilos diversos voltaram a atenÃ§Ã£o para as tensÃµes e desigualdades da sociedade brasileira.' },
  { year: '1922', title: 'Semana de Arte Moderna', text: 'Em SÃ£o Paulo, artistas defenderam novas formas de criaÃ§Ã£o. GraÃ§a Aranha participou da abertura do evento.' },
];

const characteristics = [
  'DenÃºncia das desigualdades sociais', 'ValorizaÃ§Ã£o da realidade brasileira', 'CrÃ­tica aos problemas nacionais',
  'AtenÃ§Ã£o Ã s diferenÃ§as regionais', 'ReflexÃµes sobre a identidade brasileira', 'Encontro entre formas tradicionais e novas propostas',
];

const curiosities = [
  'GraÃ§a Aranha foi um dos fundadores da Academia Brasileira de Letras, criada em 1897.',
  'CanaÃ£ saiu em 1902 e se tornou uma referÃªncia importante para os estudos do PrÃ©-Modernismo.',
  'Na abertura da Semana de Arte Moderna, em 1922, GraÃ§a Aranha apresentou a conferÃªncia â€œA emoÃ§Ã£o estÃ©tica na arte modernaâ€.',
  'A carreira diplomÃ¡tica levou o escritor a conhecer diferentes sociedades e culturas.',
  'Em CanaÃ£, Milkau e Lentz colocam em debate visÃµes distintas de sociedade.',
  'O termo PrÃ©-Modernismo reÃºne autores diferentes; nÃ£o designa uma escola literÃ¡ria com programa Ãºnico.',
];

const curiosityTitles = [
  'Um dos fundadores da ABL', 'Um romance de 1902', 'A abertura da Semana de 22',
  'Uma carreira diplomÃ¡tica', 'Dois olhares em CanaÃ£', 'Um perÃ­odo de transiÃ§Ã£o',
];

const glossary = [
  ['PrÃ©-Modernismo', 'PerÃ­odo de transiÃ§Ã£o da literatura brasileira, marcado pela crÃ­tica social e pela representaÃ§Ã£o dos problemas nacionais.'],
  ['Humanismo', 'VisÃ£o que valoriza a dignidade humana, a igualdade e a convivÃªncia entre as pessoas.'],
  ['ImigraÃ§Ã£o', 'Deslocamento de pessoas para outro paÃ­s, muitas vezes em busca de condiÃ§Ãµes de vida ou oportunidades.'],
  ['Identidade nacional', 'Conjunto de elementos histÃ³ricos, culturais e sociais que contribuem para a formaÃ§Ã£o da identidade de um paÃ­s.'],
  ['Eugenia', 'Conjunto de ideias pseudocientÃ­ficas que pretendia classificar e hierarquizar seres humanos, usado para justificar racismo e discriminaÃ§Ã£o.'],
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
          <p className="eyebrow"><span className="eyebrow-dot" /> LITERATURA BRASILEIRA Â· 1902</p>
          <p className="hero-overline">Entre palavras, ideias<br />e transformaÃ§Ãµes.</p>
          <h1>{SITE_NAME}</h1>
          <p className="hero-description">Leia sobre GraÃ§a Aranha, os conflitos de <em>CanaÃ£</em> e o Brasil do inÃ­cio do sÃ©culo XX. Ao final, hÃ¡ vinte questÃµes sobre os temas apresentados.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#escritor">Conhecer o autor <span aria-hidden="true">â†—</span></a>
            <a className="text-link" href="#/jogo">Girar a roleta <span aria-hidden="true">â†’</span></a>
            <button className="text-link intro-replay-trigger" type="button" onClick={requestTheatreReplay}>Rever apresentaÃ§Ã£o <span aria-hidden="true">â†»</span></button>
          </div>
          <div className="hero-note"><span aria-hidden="true">â€”</span><span>Romance, imigraÃ§Ã£o e sociedade brasileira.</span></div>
        </div>
        <div className="hero-art" aria-label="Ariranha, personagem literÃ¡ria fictÃ­cia que acolhe as visitas do CANAÃƒ">
          <div className="hero-art-frame"><AriranhaMascot mood="idle" className="hero-mascot" /></div>
          <span className="art-caption">ARIRANHA <i>Â·</i> O ESCRITOR DE CANAÃƒ</span>
          <span className="art-seal" aria-hidden="true">C<br /><small>1902</small></span>
          <span className="art-leaf leaf-one" aria-hidden="true">â§</span>
          <span className="art-leaf leaf-two" aria-hidden="true">â§</span>
          <span className="art-edition">CADERNO<br />NÂº 01</span>
        </div>
        <a className="scroll-cue" href="#percursos"><span /> ABRA ESTE CADERNO</a>
      </section>

      <section className="quick-section" id="percursos" aria-label="Explore o conteÃºdo">
        <div className="container quick-grid">
          {quickLinks.map((item) => (
            <a className="quick-card" href={item.href} key={item.number}>
              <span className="quick-number">{item.number}</span><span className="quick-icon"><EditorialIcon name={item.icon} /></span>
              <h2>{item.title}</h2><p>{item.text}</p><span className="quick-arrow" aria-hidden="true">â†—</span>
            </a>
          ))}
        </div>
      </section>

      <section className="content-section biography-section" id="escritor">
        <div className="container section-grid">
          <div className="section-label"><span>01</span><i /> GRAÃ‡A ARANHA</div>
          <div className="section-body">
            <p className="eyebrow dark-eyebrow">TRAJETÃ“RIA INTELECTUAL</p>
            <h2>GraÃ§a Aranha:<br /><em>escritor e diplomata.</em></h2>
            <div className="bio-layout">
              <div className="prose">
                <p>JosÃ© Pereira da GraÃ§a Aranha nasceu em SÃ£o LuÃ­s, em 1868. Formou-se em Direito e trabalhou como juiz no EspÃ­rito Santo antes de seguir a carreira diplomÃ¡tica.</p>
                <p>Seu romance <em>CanaÃ£</em> saiu em 1902. Em 1922, participou da Semana de Arte Moderna e fez a conferÃªncia de abertura. Foi tambÃ©m um dos fundadores da Academia Brasileira de Letras, da qual se desligou em 1924 ao defender mudanÃ§as na literatura.</p>
                <p>Morreu no Rio de Janeiro, em 1931.</p>
                <a className="source-link" href="https://www.academia.org.br/academicos/graca-aranha/biografia" target="_blank" rel="noreferrer">Biografia Â· Academia Brasileira de Letras â†—</a>
              </div>
              <ol className="bio-facts" aria-label="Linha do tempo biogrÃ¡fica">
                <li><b>1868</b><span>Nascimento em SÃ£o LuÃ­s, MaranhÃ£o</span></li>
                <li><b>Direito</b><span>FormaÃ§Ã£o e magistratura</span></li>
                <li><b>Diplomacia</b><span>Carreira e contato com outras culturas</span></li>
                <li><b>1902</b><span>PublicaÃ§Ã£o de <em>CanaÃ£</em></span></li>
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
            <p className="eyebrow dark-eyebrow">ROMANCE Â· 1902</p>
            <h2><em>â€œo limite de dois mundos</em><br />que se tocavamâ€</h2>
            <p className="literary-source">ARANHA, GraÃ§a. <em>CanaÃ£</em>. 11. ed. Rio de Janeiro: Briguiet, 1959, p. 28. <a href="https://www.scielo.br/j/tem/a/pRjWmLmGFr5mptrzfFjrYnG/?lang=pt" target="_blank" rel="noreferrer">ReferÃªncia da passagem â†—</a></p>
            <p className="section-lede">O romance acompanha Milkau e Lentz, imigrantes alemÃ£es no EspÃ­rito Santo. As conversas entre eles expÃµem ideias opostas sobre imigraÃ§Ã£o, racismo, trabalho e futuro do paÃ­s.</p>
            <div className="character-grid">
       9ëkh‘éì¶»§q«^vãÂö#â6æ:2:’FW'&&öÖWF–FæG&Fœ:|:6ò,:Ö&Æ–6âæò&öÖæ6RÂ–ÖvVÒFFW'&FW6V¦F6ö×æ†òFV&FR6ö'&RVR6ö6–VFFRöFW&–6Rf÷&Ö"æò'&6–ÂãÂ÷ãÂö6–FSà¢ÂöF—cà¢ÂöF—cà¢Â÷6V7F–öãà ¢Ç6V7F–öâ6Æ74æÖSÒ&6öçFVçB×6V7F–öâ†—7F÷'’×6V7F–öâ"–CÒ&6öçFW‡Fò#à¢ÆF—b6Æ74æÖSÒ&6öçF–æW"6V7F–öâÖw&–B#à¢ÆF—b6Æ74æÖSÒ'6V7F–öâÖÆ&VÂ#ãÇ7ãã3Â÷7ããÆ’óâ4ôåDU…DóÂöF—cà¢ÆF—b6Æ74æÖSÒ'6V7F–öâÖ&öG’#à¢Ç6Æ74æÖSÒ&W–V'&÷rF&²ÖW–V'&÷r#äò%$4”ÂäòDTÕòDò$ôÔä4SÂ÷à¢Æƒ#ãÆVÓî(	ÆògWGW&òì:6òVçFVæFW,:ÂöVÓãÆ'"óæò76Fş(	ÓÂöƒ#à¢Ç6Æ74æÖSÒ&Æ—FW&'’×6÷W&6R#ä$ä„Âw&:vâÆVÓä6æ:3ÂöVÓâââVBâ&–òFR¦æV—&ó¢'&–wV–WBÂ“S’Ââ3râÆ‡&VcÒ&‡GG3¢ò÷wwrç66–VÆòæ'"ö¢÷FVÒö÷&¥vÔÆÔtg#V×G'¦df§%–äróöÆæs×B"F&vWCÒ%ö&Ææ²"&VÃÒ&æ÷&VfW'&W"#å&VfW,:¦æ6–F76vVÒ(isÂöãÂ÷à¢Ç6Æ74æÖSÒ'6V7F–öâÖÆVFR#åV&Æ–6Fòæò6öÖ\:vòF&W;¦&Æ–6ÂÆVÓä6æ:3ÂöVÓâG&FFR×VFì:v2VR–æFÖ&6fÒò:×2FWö—2F&öÆœ:|:6ó¢–Ö–w&:|:6òÂG&&Æ†òÂ&6—6ÖòRF—7WF÷"FW'&ãÂ÷à¢ÆF—b6Æ74æÖSÒ'F–ÖVÆ–æR#à¢·F–ÖVÆ–æRæÖ‚†WfVçBÂ–æFW‚’ÓâÆ'F–6ÆR6Æ74æÖSÒ'F–ÖVÆ–æRÖ—FVÒ"¶W“×¶WfVçBç–V'ÓãÆF—b6Æ74æÖSÒ'F–ÖVÆ–æRÖÖ&¶W"#ãÇ7ãçµ7G&–ær†–æFW‚²’çE7F'Bƒ"Âsr—ÓÂ÷7ããÂöF—cãÆF—b6Æ74æÖSÒ'F–ÖVÆ–æRÖ6÷’#ãÇF–ÖSç¶WfVçBç–V'ÓÂ÷F–ÖSãÆƒ3ç¶WfVçBçF—FÆWÓÂöƒ3ãÇç¶WfVçBçFW‡GÓÂ÷ãÂöF—cãÂö'F–6ÆSâ—Ğ¢ÂöF—cà¢Æƒ26Æ74æÖSÒ'7V'6V7F–öâ×F—FÆR#åFVÖ2VR6†VvÒ:Æ—FW&GW&Âöƒ3à¢ÆF—b6Æ74æÖSÒ&6†&7FW&—7F–72Öw&–B#ç¶6†&7FW&—7F–72æÖ‚†—FVÒÂ–æFW‚’ÓâÆF—b6Æ74æÖSÒ&6†&7FW&—7F–2Ö6&B"¶W“×¶—FV×ÓãÇ7ãçµ7G&–ær†–æFW‚²’çE7F'Bƒ"Âsr—ÓÂ÷7ããÇç¶—FV×ÓÂ÷ãÂöF—câ—ÓÂöF—cà¢Æ6–FR6Æ74æÖSÒ&VF—F÷&–ÂÖæ÷FR#ãÆ#åVÖö'6W'f:|:6óÂö#ãÇäò,:’ÔÖöFW&æ—6Öòì:6òfö’VÖW66öÆÆ—FW,:&–†öÖö|:¦æVâfö’VÒW,:ÖöFòFRG&ç6œ:|:6òVR&WVæ—RF–fW&VçFW2WF÷&W2Rf÷&Ö2FR&÷&F"&VÆ–FFR'&6–ÆV—&ãÂ÷ãÂö6–FSà¢ÂöF—cà¢ÂöF—cà¢Â÷6V7F–öãà ¢Ç6V7F–öâ6Æ74æÖSÒ&6öçFVçB×6V7F–öâ7W&–÷6—F–W2×6V7F–öâ"–CÒ&7W&–÷6–FFW2#à¢ÆF—b6Æ74æÖSÒ&6öçF–æW"6V7F–öâÖw&–B#à¢ÆF—b6Æ74æÖSÒ'6V7F–öâÖÆ&VÂ#ãÇ7ããCÂ÷7ããÆ’óâäõD2DRÄT•EU$ÂöF—cà¢ÆF—b6Æ74æÖSÒ'6V7F–öâÖ&öG’#à¢Ç6Æ74æÖSÒ&W–V'&÷rF&²ÖW–V'&÷r#ääõD2DRÄT•EU$Â÷ãÆƒ#äfF÷2RÆVÓçFW&Ö÷2ãÂöVÓãÂöƒ#à¢ÆF—b6Æ74æÖSÒ&7W&–÷6—G’Öw&–B#ç¶7W&–÷6—F–W2æÖ‚†—FVÒÂ–æFW‚’ÓâÆFWF–Ç26Æ74æÖSÒ&7W&–÷6—G’Ö6&B"¶W“×¶—FV×ÓãÇ7VÖÖ'“ãÇ7ãçµ7G&–ær†–æFW‚²’çE7F'Bƒ"Âsr—ÓÂ÷7ããÆ#ç¶7W&–÷6—G•F—FÆW5¶–æFW…×ÓÂö#ãÆ’&–Ö†–FFVãÒ'G'VR#â³Âö“ãÂ÷7VÖÖ'“ãÇç¶—FV×ÓÂ÷ãÂöFWF–Ç3â—ÓÂöF—cà¢Æƒ26Æ74æÖSÒ'7V'6V7F–öâ×F—FÆRvÆ÷76'’×F—FÆR#ävÆ÷7<:&–óÂöƒ3à¢ÆF—b6Æ74æÖSÒ&vÆ÷76'’Öw&–B#ç¶vÆ÷76'’æÖ‚…·FW&ÒÂFVf–æ—F–öåÒ’ÓâÆ'F–6ÆR6Æ74æÖSÒ&vÆ÷76'’Ö6&B"¶W“×·FW&×ÓãÆƒCç·FW&×ÓÂöƒCãÇç¶FVf–æ—F–öçÓÂ÷ãÂö'F–6ÆSâ—ÓÂöF—cà¢ÂöF—cà¢ÂöF—cà¢Â÷6V7F–öãà ¢Ç6V7F–öâ6Æ74æÖSÒ&6†ÆÆVævRÖ&æB#à¢ÆF—b6Æ74æÖSÒ&6öçF–æW"6†ÆÆVævRÖ–ææW"#ãÆF—cãÇ6Æ74æÖSÒ&W–V'&÷r#ãR+rTU5L9TU3Â÷ãÆƒ#äÆV–âVç6RãÆ'"óãÆVÓå&W7öæFãÂöVÓãÂöƒ#ãÇåf–çFRVW7L;VW26ö'&Rw&:v&æ†ÂÆVÓä6æ:3ÂöVÓâRò6öçFW‡Fò†—7L;7&–6òãÂ÷ãÂöF—cãÆ6Æ74æÖSÒ&'WGFöâ'WGFöâ×W""‡&VcÒ"2ö¦övò#ä6W76"2VW7L;VW2Ç7â&–Ö†–FFVãÒ'G'VR#î(isÂ÷7ããÂöãÇ7â6Æ74æÖSÒ&6†ÆÆVævRÖ÷&æÖVçB"&–Ö†–FFVãÒ'G'VR#î(	CÂ÷7ããÂöF—cà¢Â÷6V7F–öãà¢Æfö÷FW"6Æ74æÖSÒ'6—FRÖfö÷FW"6öçF–æW"#ãÇ7ãì*’##b4ä82+r&ö¦WFòW66öÆ"FRÆ—FW&GW&'&6–ÆV—&Â÷7ããÇ7ãä&—&æ†:’VÖW'6öævVÒf–66–öæÂÂ7&–F&W7FR&ö¦WFòR–ç7—&Fæ&—&æ†'&6–ÆV—&ãÂ÷7ããÆ‡&VcÒ"6–æ–6–ò#åföÇF"ò–ì:Ö6–ò(iÂöãÂöfö÷FW#à¢ÂöÖ–ãà¢“°§Ğ 