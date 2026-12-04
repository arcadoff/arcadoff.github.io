'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mark } from './Logo';
import { YOUTUBE } from '@/data/games';

const links = [
  { href: '/#games', label: 'Games' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  return (
    <header className={`nav ${scrolled ? 'nav-s' : ''}`}>
      <div className="nav-in">
        <Link href="/" className="nav-brand" onClick={() => setOpen(false)} aria-label="Arcadoff home">
          <Mark size={30} />
          <span className="nav-word">ARCADOFF</span>
        </Link>
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (<Link key={l.href} href={l.href} className="nav-link">{l.label}</Link>))}
          <a href={YOUTUBE} target="_blank" rel="noopener" className="btn btn-sm btn-ghost">YouTube</a>
        </nav>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className={`bars ${open ? 'x' : ''}`} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="drawer" aria-label="Mobile" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
            {links.map((l, i) => (
              <motion.div key={l.href} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 * i }}>
                <Link href={l.href} className="drawer-link" onClick={() => setOpen(false)}>{l.label}</Link>
              </motion.div>
            ))}
            <a href={YOUTUBE} target="_blank" rel="noopener" className="drawer-link" onClick={() => setOpen(false)}>YouTube</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
