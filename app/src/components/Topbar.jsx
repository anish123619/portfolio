import { useEffect, useRef, useState } from 'react';
import { navLinks, ticker } from '../data';

function Topbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');
  const buttonRef = useRef(null);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Highlight the menu link of the section you are looking at
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const targets = navLinks.map(l => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    targets.forEach(t => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="topbar" id="top">
      <div className="wrap topbar-inner">
        <a className="logo" href="#top" aria-label="Tamang Anish, back to top">
          <span className="logo-mark" aria-hidden="true">TA</span>
          <span className="logo-text">TAMANG ANISH</span>
        </a>

        <button
          ref={buttonRef}
          className="menu-btn"
          id="menuBtn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="siteNav"
          onClick={() => setOpen(o => !o)}
        >
          <span></span><span></span><span></span>
        </button>

        <nav id="siteNav" className={open ? 'is-open' : undefined} aria-label="Main">
          {navLinks.map(l => {
            const isCurrent = current === l.id;
            const classes = [l.cta ? 'nav-cta' : '', isCurrent ? 'is-current' : '']
              .filter(Boolean)
              .join(' ');
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={classes || undefined}
                aria-current={isCurrent ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            );
          })}
        </nav>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...ticker, ...ticker].map((text, i) => (
            <span key={i}>⚠ {text}</span>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Topbar;