'use client';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const links = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Subjects', href: '#subjects' },
  { label: 'Why MOT', href: '#why-mot' },
  { label: 'Testimonials', href: '#testimonials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#" className={styles.logo}>
        <span className={styles.logoMot}>MOT</span>
        <span className={styles.logoFull}>Moms on Teaching</span>
      </a>

      <ul className={styles.links}>
        {links.map(l => (
          <li key={l.label}><a href={l.href}>{l.label}</a></li>
        ))}
      </ul>

      <a href="https://momsonteaching.com/en/node/32" target="_blank" rel="noreferrer" className={styles.cta}>
        Book Free Trial
      </a>

      <button className={styles.burger} onClick={() => setOpen(!open)} aria-label="Toggle menu">
        <span className={open ? styles.barOpen1 : ''} />
        <span className={open ? styles.barOpen2 : ''} />
        <span className={open ? styles.barOpen3 : ''} />
      </button>

      {open && (
        <div className={styles.mobileMenu}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="https://momsonteaching.com/en/node/32" className={styles.mobileCta} target="_blank" rel="noreferrer">
            Book Free Trial →
          </a>
        </div>
      )}
    </nav>
  );
}
