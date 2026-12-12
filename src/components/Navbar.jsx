import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { RESUME_URL } from '../links';
import './Navbar.css';

const Navbar = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Close the phone menu whenever the page changes.
  useEffect(() => setOpen(false), [pathname]);
  // Only the home page opens on the dark hero; elsewhere the nav needs its backdrop from the start.
  const solid = scrolled || pathname !== '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="nav" data-scrolled={solid || open ? '' : undefined} data-open={open ? '' : undefined}>
      <div className="nav-inner container">
        <Link className="nav-logo" to="/">
          Himanshi
        </Link>
        <nav className="nav-links" aria-label="Primary">
          <Link to="/#work">Work</Link>
          <Link to="/how-i-design">Process</Link>
          <Link to="/about">About me</Link>
          <Link to={{ hash: '#contact' }}>Contact</Link>
        </nav>
        <a className="nav-resume" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
        <button
          type="button"
          className="nav-burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen(o => !o)}
        >
          <span />
          <span />
        </button>
      </div>
      <nav id="nav-menu" className="nav-menu container" aria-label="Menu" hidden={!open}>
        <Link to="/#work" onClick={() => setOpen(false)}>Work</Link>
        <Link to="/how-i-design" onClick={() => setOpen(false)}>Process</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About me</Link>
        <Link to={{ hash: '#contact' }} onClick={() => setOpen(false)}>Contact</Link>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">Resume ↗</a>
      </nav>
    </header>
  );
};

export default Navbar;
