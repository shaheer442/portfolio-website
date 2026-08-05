import { useState, useEffect } from 'react';

const LINKS = [
  { id: 'background', label: 'background' },
  { id: 'projects', label: 'projects' },
  { id: 'skills', label: 'skills' },
  { id: 'experience', label: 'experience' },
  { id: 'contact', label: 'contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__logo">shaheer<span className="nav__logo-dim">.dev</span></a>

        <nav className="nav__links">
          {LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="nav__link"><span className="nav__link-slash">/</span>{link.label}</a>
          ))}
        </nav>

        <a href="#contact" className="nav__cta">get in touch</a>

        <button className="nav__toggle" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <div className="nav__mobile">
          {LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="nav__mobile-link" onClick={() => setOpen(false)}>/{link.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}