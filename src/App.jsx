import { useEffect, useRef, useState } from 'react';
import content from './content.json';

const asset = (name) => `/assets/${name}.webp`;
const filters = [['all', 'All work'], ['branding', 'Branding'], ['social', 'Social media'], ['internal', 'Internal & events']];

function Reveal({ as: Element = 'div', variant = 'rise', delay = 0, className = '', style, children, ...props }) {
  const element = useRef(null);
  useEffect(() => {
    const node = element.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const show = () => { node.classList.remove('is-pending'); node.classList.add('is-revealed'); };
    if (!('IntersectionObserver' in window)) { show(); return; }
    const reset = (leavingFocus = false) => {
      if (preference.matches || (!leavingFocus && node.contains(document.activeElement))) return;
      node.classList.remove('is-revealed');
      node.classList.add('is-pending');
    };
    const isAway = () => {
      const bounds = node.getBoundingClientRect();
      return bounds.bottom < -96 || bounds.top > window.innerHeight + 96;
    };
    // Separate entry/exit boundaries avoid flicker as a translated print crosses the edge.
    if (preference.matches) show();
    else if (node.getBoundingClientRect().top >= window.innerHeight) reset();
    const entrance = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) show();
    }, { threshold: 0, rootMargin: '0px 0px -32px 0px' });
    const departure = new IntersectionObserver(entries => {
      if (entries.some(entry => !entry.isIntersecting) && isAway()) reset();
    }, { threshold: 0, rootMargin: '96px 0px 96px 0px' });
    entrance.observe(node);
    departure.observe(node);
    const onPreference = () => { if (preference.matches || !isAway()) show(); else reset(); };
    const onFocus = () => show();
    const onBlur = event => { if (!node.contains(event.relatedTarget) && isAway()) reset(true); };
    preference.addEventListener('change', onPreference);
    node.addEventListener('focusin', onFocus);
    node.addEventListener('focusout', onBlur);
    return () => {
      entrance.disconnect();
      departure.disconnect();
      preference.removeEventListener('change', onPreference);
      node.removeEventListener('focusin', onFocus);
      node.removeEventListener('focusout', onBlur);
    };
  }, []);
  return <Element ref={element} data-reveal={variant} className={className} style={{ '--reveal-delay': `${delay}ms`, ...style }} {...props}>{children}</Element>;
}

function Icon({ name = 'arrow', className = '', ...props }) {
  const paths = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    diagonal: <path d="M6 18 18 6M6 6h12v12" />,
    down: <path d="M12 4v16M5 13l7 7 7-7" />,
    plus: <path d="M12 5v14M5 12h14" />,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M15 8V4H4v11h4" /></>,
    menu: <path d="M4 8h16M4 16h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    download: <><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></>,
    star: <path d="m12 2 2.7 6.6L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-3.4Z" />,
    heart: <path d="M12 21S2 15 2 8.5C2 2.5 9 1 12 7c3-6 10-4.5 10 1.5C22 15 12 21 12 21Z" />,
    graduation: <><path d="m2 9 10-5 10 5-10 5L2 9Zm4 3v6c3 3 9 3 12 0v-6M22 9v8" /></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7.5 10v7m0-10v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4" /></>,
    phone: <path d="m8 3 3 5-3 3c1.3 2.5 2.5 3.7 5 5l3-3 5 3c-1 4-3 6-7 4C8 17 4 13 3 7c-.5-3 2-4 5-4Z" />,
  };
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

function ToolIcon({ tool }) {
  // Local, decorative glyphs; the visible names provide the accessible labels.
  const glyphs = {
    Canva: <><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.4-3.4 1.7 1.7 0 0 1 1.2-2.9H17A4 4 0 0 0 21 11a9 9 0 0 0-9-8Z" /><circle cx="7.5" cy="10" r=".7" /><circle cx="11" cy="7" r=".7" /><circle cx="15.5" cy="8.5" r=".7" /></>,
    CapCut: <><path d="m5 4 14 16M5 20 19 4" /><circle cx="5" cy="7" r="3" /><circle cx="5" cy="17" r="3" /></>,
    Notion: <><rect x="5" y="3" width="15" height="18" rx="2" /><path d="M5 7H3m2 5H3m2 5H3M9 16V8l7 8V8" /></>,
    Trello: <><rect x="3" y="3" width="18" height="18" rx="3" /><rect x="7" y="7" width="3" height="10" rx=".5" /><rect x="14" y="7" width="3" height="6" rx=".5" /></>,
    'Google Workspace': <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    'Microsoft Office': <><path d="m14 3 6 3v12l-6 3V3Zm0 2L4 7v10l10 2M8 9v6m3-7v8" /></>,
    Facebook: <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-1.5 1.5-1.5H18V2h-3c-3 0-5 2-5 5v2H7v4h3v8" />,
    Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".5" /></>,
    TikTok: <><path d="M14 3v13a4 4 0 1 1-4-4M14 3c0 4 3 6 6 6V6c-2 0-3-1-3-3h-3Z" /></>,
  };
  return <svg className="tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{glyphs[tool]}</svg>;
}

function SkillIcon({ index }) {
  const marks = [
    <><rect x="5" y="3" width="14" height="18" rx="1" /><circle cx="10" cy="8" r="1.5" /><path d="m7 15 4-4 6 6M8 19h8" /></>,
    <><path d="M5 4h14v12H9l-4 4V4Z" /><path d="m10 8 5 3-5 2V8Z" /></>,
    <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m10 9 5 3-5 3V9ZM7 5v14M17 5v14M3 9h4m-4 6h4m10-6h4m-4 6h4" /></>,
    <><path d="m4 10 12-5v14L4 14v-4Zm12-2 4-2v12l-4-2M6 15l2 6h4l-2-5M4 10H2v4h2" /></>,
    <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-14 5 3 3 6-5" /></>,
    <><path d="M3 7h7l2 2h9v11H3V7Zm2 0V3h14v6M7 13h10M7 16h7" /></>,
    <><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z" /><path d="M19 2v4m-2-2h4" /></>,
  ];
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{marks[index]}</svg>;
}

function CreativeToolkit() {
  return <section className="skills-section" id="toolkit" aria-labelledby="toolkit-title">
    <Reveal className="toolkit-heading"><h3 id="toolkit-title">My creative <em>toolkit.<svg className="toolkit-underline" viewBox="0 0 180 12" fill="none" aria-hidden="true"><path d="M3 8Q75 0 177 5" pathLength="1" /></svg></em></h3><Icon name="star" /></Reveal>
    <div className="skills-columns">
      <div className="skills-capabilities"><Reveal as="h4">What I do</Reveal><ul className="skill-list">{content.skills.map((skill, index) => <Reveal as="li" key={skill}><span className={`skill-mark skill-mark-${index % 3}`}><SkillIcon index={index} /></span><span>{skill}</span></Reveal>)}</ul></div>
      <div className="tool-panel"><Reveal as="h4">What I work with</Reveal><Reveal as="ul" className="tool-list">{content.tools.map((tool, index) => <li key={tool} style={{ '--tool-delay': `${index * 30}ms`, '--tool-angle': `${index % 2 ? 7 : -7}deg` }}><span className="tool-symbol"><ToolIcon tool={tool} /></span><span>{tool}</span></li>)}</Reveal></div>
    </div>
    <p className="strengths">A detail-loving, adaptable, organized creative who’s always up for learning something new.</p>
  </section>;
}

function Header({ active, isProject }) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const close = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return <header className="site-header">
    <a className="wordmark" href="#top" aria-label="Ali Domingo, home" onClick={() => setMenuOpen(false)}>ali<span>.</span><Icon name="star" /></a>
    <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
    <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} id="main-nav" aria-label="Main navigation">
      {[['work', 'My work'], ['about', 'About me'], ['experience', 'Experience']].map(([id, label]) => <a key={id} href={`#${id}`} className={(isProject ? id === 'work' : active === id) ? 'nav-link is-active' : 'nav-link'} aria-current={(isProject ? id === 'work' : active === id) ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
      <a href="#contact" className="nav-contact" onClick={() => setMenuOpen(false)}>Let’s talk <Icon name="diagonal" /></a>
    </nav>
  </header>;
}

function Hero() {
  return <section className="hero" id="top" aria-labelledby="intro-title">
    <div className="hero-layout wrap">
      <Reveal className="hero-copy" variant="hero-copy">
        <h1 id="intro-title"><span className="hero-name-first">Ali</span> <em>Domingo.</em></h1>
        <p className="hero-thought">A storyteller at heart.<br />A strategist in the making.</p>
        <p className="hero-description">A business administration graduate from UP Diliman, bringing ideas to life through visual storytelling, thoughtful content, and a little creative curiosity.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <Icon name="diagonal" /></a><a className="text-link" href="#about">A little about me <Icon /></a></div>
        <div className="hero-footnote"><span className="tiny-flower" aria-hidden="true"><Icon name="star" /></span><span>Business mind. Creative heart.</span></div>
      </Reveal>
      <Reveal className="scrapbook" variant="hero-collage" aria-label="A glimpse of Ali and her creative work">
        <a className="art-print print-one" href="#project/advocacy" aria-label="Explore Ali’s advocacy designs"><img src={asset('human-rights')} alt="" width="380" height="380" /><span>stories with purpose</span></a>
        <figure className="portrait-print"><div className="portrait-ground"><img src={asset('ali-portrait')} alt="Ali Domingo in her UP graduation attire" width="1033" height="1549" fetchPriority="high" /></div><figcaption>hi, that’s me!</figcaption></figure>
        <a className="art-print print-two" href="#project/paburrito" aria-label="Explore the PaBurrito project"><img src={asset('paburrito-launch')} alt="" width="648" height="810" /><span>ideas, made real.</span></a>
        <div className="scrapbook-note"><span>A little strategy.<br />A lot of heart.</span><Icon name="star" /></div>
        <span className="scrapbook-spark" aria-hidden="true"><Icon name="star" /></span>
      </Reveal>
    </div>
    <Reveal className="hero-bottom wrap"><span>Welcome to my little corner of the internet.</span><a href="#work">Take a look around <Icon name="down" /></a></Reveal>
  </section>;
}

function ProjectPreview({ theme, showOpen = true }) {
  return <div className={`project-preview preview-${theme}`} aria-hidden="true">
    {theme === 'paburrito' && <><img className="preview-image image-a" src={asset('paburrito-mark')} alt="" loading="lazy" /><img className="preview-image image-b" src={asset('paburrito-launch')} alt="" loading="lazy" /><img className="preview-image image-c" src={asset('paburrito-combo')} alt="" loading="lazy" /></>}
    {theme === 'advocacy' && <><img className="preview-image image-a" src={asset('human-rights')} alt="" loading="lazy" /><img className="preview-image image-b" src={asset('childrens-month')} alt="" loading="lazy" /></>}
    {theme === 'kumu' && <><img className="preview-image image-a" src={asset('kumu-bingo')} alt="" loading="lazy" /><img className="preview-image image-b" src={asset('kumu-movie')} alt="" loading="lazy" /></>}
    {theme === 'cap' && <><img className="preview-image image-a" src={asset('cap-muscapteers')} alt="" loading="lazy" /><img className="preview-image image-b" src={asset('cap-bookdrive')} alt="" loading="lazy" /></>}
    {showOpen && <span className="preview-open"><Icon name="diagonal" /></span>}
  </div>;
}

function Work() {
  const [filter, setFilter] = useState('all');
  const projects = content.projects.filter(p => filter === 'all' || p.filters.includes(filter));
  return <section className="work-section section-space wrap" id="work" aria-labelledby="work-title">
    <Reveal className="section-heading"><h2 id="work-title">Made with <em>purpose.</em></h2><p>A selection of ideas I’ve helped bring to life.<br />A little bit of strategy, a whole lot of making.</p></Reveal>
    <div className="work-toolbar"><div className="work-filters" role="group" aria-label="Filter creative work">{filters.map(([id, label]) => <button key={id} className={filter === id ? 'filter-button is-selected' : 'filter-button'} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}</div><span className="work-count" aria-live="polite">{projects.length} {projects.length === 1 ? 'collection' : 'collections'}</span></div>
    <div className="project-grid">
      {projects.map((project, index) => <Reveal as="a" variant="paper" className="project-card" key={project.id} href={`#project/${project.id}`} style={{ '--reveal-angle': `${index % 2 ? 2 : -2}deg` }}>
        <ProjectPreview theme={project.theme} />
        <div className="project-caption"><div><h3>{project.title}</h3><p className="project-category">{project.category}</p><p className="project-subtitle">{project.subtitle}</p></div><Icon name="diagonal" /></div>
      </Reveal>)}
    </div>
  </section>;
}

function About() {
  return <section className="about-section section-space" id="about" aria-labelledby="about-title"><div className="about-grid wrap">
    <Reveal className="about-intro"><div className="about-heart" aria-hidden="true"><Icon name="heart" /><Icon name="star" /></div><h2 id="about-title">A business mind.<br />A <em className="about-accent">creative heart.<svg viewBox="0 0 340 20" fill="none" aria-hidden="true"><path d="M4 13Q140 1 334 8M68 18Q212 9 296 15" pathLength="1" /></svg></em></h2><p>I see every project as a chance to build something that connects, empowers, and makes people feel seen.</p><p>Whether I’m leading a team or crafting a message, I’m driven by the belief that even the smallest ideas can spark lasting impact.</p><a className="text-link light-link" href="#experience">Get to know my journey <Icon /></a></Reveal>
    <Reveal variant="paper" className="ali-notes"><span className="note-tape" aria-hidden="true" /><p className="notes-heading">There’s a little of me<br />in everything I do.</p>{[['A', 'Aspirations', 'fuel me.'], ['L', 'Leadership', 'challenges me.'], ['I', 'Ideas', 'inspire me.']].map(([letter, word, phrase], index) => <div className="ali-note" key={letter} style={{ '--note-delay': `${120 + index * 90}ms` }}><span className="ali-initial" aria-hidden="true">{letter}</span><p><strong>{word}</strong><br />{phrase}</p><Icon name={index === 0 ? 'star' : index === 1 ? 'arrow' : 'heart'} /></div>)}<span className="note-signature" aria-hidden="true">ali.<Icon name="star" /></span></Reveal>
  </div></section>;
}

function Experience() {
  const [type, setType] = useState('experience');
  const [openId, setOpenId] = useState('upaa');
  const switchType = (next) => { setType(next); setOpenId(content[next][0].id); };
  return <section className="resume-section section-space wrap" id="experience" aria-labelledby="experience-title">
    <div className="resume-layout">
      <aside className="resume-aside">
        <Reveal className="resume-intro">
          <span className="resume-flourish" aria-hidden="true"><Icon name="star" /><span /><Icon name="star" /></span>
          <h2 id="experience-title">A little<br /><em className="background-accent">background.<svg viewBox="0 0 340 24" fill="none" aria-hidden="true"><path d="M5 16Q158 1 332 11M100 22Q228 12 299 17" pathLength="1" /></svg></em></h2>
          <p>Creative thinking, practical experience, and a willingness to keep learning.</p>
          <a className="button button-outline" href="/ali-domingo-resume.pdf" download>Download résumé <Icon name="download" /></a>
        </Reveal>
        <Reveal variant="paper" className="education">
          <svg className="education-clip" viewBox="0 0 32 60" fill="none" aria-hidden="true"><path d="M23 41V11a8 8 0 0 0-16 0v35a6 6 0 0 0 12 0V15a4 4 0 0 0-8 0v26" /></svg>
          <Icon name="graduation" />
          <h3>{content.education.school}</h3><p>{content.education.degree}</p>
          <span>{content.education.dates} <span aria-hidden="true">·</span> GWA {content.education.gwa}</span>
        </Reveal>
      </aside>
      <div className="experience-main">
        <Reveal className="experience-switch" role="group" aria-label="Choose experience category"><button className={type === 'experience' ? 'is-selected' : ''} aria-pressed={type === 'experience'} onClick={() => switchType('experience')}>Work experience</button><button className={type === 'leadership' ? 'is-selected' : ''} aria-pressed={type === 'leadership'} onClick={() => switchType('leadership')}>Leadership</button></Reveal>
        <div className="experience-list">{content[type].map(item => <Reveal as="article" className={'experience-item ' + (openId === item.id ? 'is-open' : '')} key={item.id}><h3><button className="experience-toggle" aria-expanded={openId === item.id} aria-controls={'experience-' + item.id} onClick={() => setOpenId(openId === item.id ? null : item.id)}><span><span className="experience-company">{item.organization}</span><span className="experience-role">{item.role}</span></span><span className="experience-meta"><span>{item.dates}</span><Icon name="plus" /></span></button></h3><div className="experience-description" id={'experience-' + item.id} hidden={openId !== item.id}><p>{item.description}</p></div></Reveal>)}</div>
      </div>
    </div>
    <CreativeToolkit />
  </section>;
}

function Contact() {
  const [copyMessage, setCopyMessage] = useState('');
  const timer = useRef();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(content.email); setCopyMessage('Email address copied.'); }
    catch { setCopyMessage('Couldn’t copy. Select the email address or use the email link.'); }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopyMessage(''), 5000);
  };
  return <footer className="contact-section" id="contact"><div className="contact-inner wrap">
    <div className="contact-top">
      <Reveal className="contact-intro">
        <h2>Got a story <em className="contact-accent">to tell?<svg viewBox="0 0 180 16" fill="none" aria-hidden="true"><path d="M3 11Q76 1 177 7M50 15Q114 8 159 12" pathLength="1" /></svg></em></h2>
        <p>A project, an opportunity, or just a hello.<br />I’m all ears (and heart).</p>
      </Reveal>
      <Reveal className="contact-actions" delay={80}>
        <a className="button button-primary contact-email-action" href={'mailto:' + content.email}>Let’s make something meaningful <Icon name="diagonal" /></a>
        <div className="email-link-group"><a href={'mailto:' + content.email}>{content.email}</a><button className="copy-button" aria-label="Copy email address" onClick={copyEmail}><Icon name="copy" /></button><span className="copy-feedback" role="status">{copyMessage}</span></div>
        <div className="social-links">
          <a className="contact-social contact-linkedin" href={content.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" /><span>LinkedIn</span><Icon name="diagonal" className="social-arrow" /></a>
          <a className="contact-social contact-phone" href={'tel:' + content.phone.replaceAll(' ', '')}><Icon name="phone" /><span>Call me</span><Icon name="diagonal" className="social-arrow" /></a>
        </div>
      </Reveal>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Ali Domingo</span><span>Made of ideas, intention & a little heart.</span><a href="#top">Back to top <Icon name="down" /></a></div>
  </div></footer>;
}

function ProjectPage({ project }) {
  const heading = useRef(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [project.id]);
  const next = content.projects[(content.projects.indexOf(project) + 1) % content.projects.length];
  return <main className={`project-page project-${project.theme}`} id="top"><div className="wrap"><a className="back-link text-link" href="#work"><Icon /> Back to my work</a><div className="project-page-heading"><h1 ref={heading} tabIndex="-1">{project.title}</h1><p className="project-page-subtitle">{project.subtitle}</p></div><div className="project-hero-art" role="img" aria-label={`A selection of Ali’s original ${project.title} artwork`}><ProjectPreview theme={project.theme} showOpen={false} /></div><div className="project-context"><div><span>My role</span><p>{project.role}</p></div><div><span>The setting</span><p>{project.context}</p></div><div><span>The work</span><p>{project.category}</p></div></div><Reveal className="project-story"><p className="project-intro">{project.intro}</p><div><h2>My part in the story</h2><p>{project.contribution}</p><p>{project.note}</p></div></Reveal><p className="gallery-hint">A closer look <Icon name="down" /><span>Select any piece to open the full image.</span></p><div className="project-gallery">{project.images.map(image => <Reveal as="figure" variant="paper" key={image.src}><a href={asset(image.src)} target="_blank" rel="noreferrer" aria-label={`Open full image: ${image.caption}`}><img src={asset(image.src)} alt={image.alt} loading="lazy" /></a><figcaption>{image.caption}<Icon name="diagonal" /></figcaption></Reveal>)}</div><Reveal className="next-project"><span>Keep exploring</span><a href={`#project/${next.id}`}><span>{next.title}</span><Icon name="diagonal" /></a></Reveal></div><Contact /></main>;
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [active, setActive] = useState('');
  const projectId = hash.startsWith('#project/') ? hash.slice(9) : null;
  const project = content.projects.find(item => item.id === projectId);
  const skipToContent = (event) => {
    event.preventDefault();
    const target = document.getElementById('main-content');
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  useEffect(() => {
    if (projectId) { window.scrollTo({top:0, behavior:'instant'}); return; }
    const targetId = hash.slice(1) || 'top';
    const frame = window.requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({behavior:'instant'}));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
    ['top', 'work', 'about', 'experience', 'contact'].forEach(id => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => { window.cancelAnimationFrame(frame); observer.disconnect(); };
  }, [projectId, hash]);
  useEffect(() => { document.title = project ? `${project.title} — Ali Domingo` : 'Ali Domingo — A creative at heart'; }, [project]);
  return <><a className="skip-link" href="#main-content" onClick={skipToContent}>Skip to content</a><Header active={active} isProject={!!projectId} />{project ? <div id="main-content" tabIndex="-1"><ProjectPage project={project} /></div> : projectId ? <main className="not-found wrap" id="main-content" tabIndex="-1"><h1>That page isn’t in my scrapbook.</h1><p>Let’s find you something creative to explore.</p><a className="button button-primary" href="#work">Back to my work <Icon /></a></main> : <><main id="main-content" tabIndex="-1"><Hero /><Work /><About /><Experience /></main><Contact /></>}</>;
}
