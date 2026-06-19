import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.text}>
        © 2025 <span>Sher Fayaz</span>. Built with passion &amp; Python.
      </div>
      <div className={styles.links}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="mailto:fayazwazir470@gmail.com">Email</a>
      </div>
    </footer>
  );
}
