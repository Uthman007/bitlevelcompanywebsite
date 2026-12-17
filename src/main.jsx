import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Check, Code2, Cpu, Headphones, Layers3, Menu, Network, ShieldCheck, Sparkles, Wrench, X } from 'lucide-react';
import './styles.css';

const services = [
  { number: '01', icon: Code2, title: 'Website development', text: 'Fast, intuitive websites that make a great first impression and turn visitors into customers.' },
  { number: '02', icon: Braces, title: 'Software engineering', text: 'Purpose-built software that streamlines your work and grows with your business.' },
  { number: '03', icon: Network, title: 'Network engineering', text: 'Secure, reliable networks that keep your people and operations connected.' },
  { number: '04', icon: Cpu, title: 'Computer engineering & repair', text: 'Expert setup, diagnostics and repair to keep your devices performing at their best.' },
  { number: '05', icon: Headphones, title: 'Software installation & support', text: 'The right tools, correctly installed, with friendly support whenever you need it.' },
  { number: '06', icon: Layers3, title: 'Information systems', text: 'Connected systems that help you manage information and make confident decisions.' },
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="header">
        <a className="brand" href="#top" aria-label="Bit Level Technologies home" onClick={closeMenu}>
          <img src="/blt-logo.png" alt="" />
          <span>bit level <b>technologies</b><small>LIMITED</small></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#about" onClick={closeMenu}>Who we are</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> TECHNOLOGY, ENGINEERED FOR YOU</div>
            <h1>Make technology<br />work <span>for you.</span></h1>
            <p>From your first website to the systems behind your business, we turn technology into something you can count on.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Let’s build something <ArrowRight size={17} /></a>
              <a className="text-link" href="#services">Explore our services <ArrowDown size={15} /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract blue digital network illustration">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="core"><img src="/blt-logo.png" alt="Bit Level Technologies" /></div>
            <span className="node node-a"><Code2 size={21} /></span><span className="node node-b"><Network size={21} /></span><span className="node node-c"><Cpu size={21} /></span>
            <span className="art-caption">IDEAS INTO INFRASTRUCTURE <i>✳</i></span>
          </div>
          <div className="hero-foot"><span>LAGOS, NIGERIA</span><a href="#services">SCROLL TO EXPLORE <ArrowDown size={14} /></a><span>BUILT ON TRUST & CURIOSITY</span></div>
        </section>

        <section className="intro" id="about">
          <div className="section-kicker">A BETTER WAY TO DO TECH <span>✳</span></div>
          <div className="intro-content"><h2>Good technology should make life <span>simpler.</span></h2><div className="intro-note"><p>We’re Bit Level Technologies Limited: a hands-on technology partner for people with big ideas and businesses ready to move forward.</p><p>We bring the right people, practical thinking and dependable engineering together to make it happen.</p><a href="#contact" className="underlink">A little more about us <ArrowUpRight size={16} /></a></div></div>
          <div className="value-row"><div><ShieldCheck size={19} /><span>Thoughtfully built</span></div><div><Wrench size={19} /><span>Made to work</span></div><div><Sparkles size={19} /><span>Ready for what’s next</span></div></div>
        </section>

        <section className="services" id="services">
          <div className="services-heading"><div><div className="section-kicker">WHAT WE DO <span>✳</span></div><h2>Everything you need.<br /><span>All in one place.</span></h2></div><p>Practical technology services, delivered with care. Choose what you need now and build from there.</p></div>
          <div className="service-grid">{services.map(({ number, icon: Icon, title, text }) => <article className="service-card" key={number}><div className="card-top"><span className="service-icon"><Icon size={21} strokeWidth={1.7} /></span><span className="card-number">{number}</span></div><h3>{title}</h3><p>{text}</p><a href="#contact" aria-label={`Ask us about ${title}`}><ArrowUpRight size={17} /></a></article>)}</div>
        </section>

        <section className="approach"><div className="approach-left"><div className="section-kicker">HOW WE WORK <span>✳</span></div><h2>Thoughtful from<br />the <span>first hello.</span></h2><p>No confusing jargon or one-size-fits-all fixes. We listen, understand what matters to you and find the best way forward together.</p><a className="underlink" href="#contact">Start a conversation <ArrowRight size={16} /></a></div><div className="steps"><div className="step"><span>01</span><div><h3>We listen</h3><p>Tell us where you are and what you’re aiming for.</p></div><Check size={18} /></div><div className="step"><span>02</span><div><h3>We make a plan</h3><p>Get a clear, practical path built around your needs.</p></div><Check size={18} /></div><div className="step"><span>03</span><div><h3>We get it done</h3><p>We build, set up and support you along the way.</p></div><Check size={18} /></div></div></section>

        <section className="contact" id="contact"><div className="contact-shape" aria-hidden="true">B</div><div className="section-kicker">YOUR NEXT STEP <span>✳</span></div><h2>Let’s make it<br /><span>work for you.</span></h2><p>Have a project in mind or a tech challenge to solve? Explore how we can help.</p><a className="button button-dark" href="#services">Explore our services <ArrowRight size={17} /></a></section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#top"><img src="/blt-logo.png" alt="" /><span>bit level <b>technologies</b><small>LIMITED</small></span></a><span className="footer-tag">TECHNOLOGY, ENGINEERED FOR YOU.</span><span className="copyright">© {new Date().getFullYear()} Bit Level Technologies Limited</span></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
