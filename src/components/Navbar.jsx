import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const links = ['about','skills','experience','projects','testimonials','contact'];

export default function Navbar() {
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let cur = '';
      links.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>&lt;<span>SF</span> /&gt;</div>

      <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
        {links.map(id => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={active === id ? styles.activeLink : ''}
              onClick={() => setMenuOpen(false)}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          </li>
        ))}
      </ul>

      <a href="mailto:fayazwazir470@gmail.com" className={styles.hireCta}>Hire Me</a>

      <button className={styles.burger} onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
        <span /><span /><span />
      </button>
    </nav>
  );
}
