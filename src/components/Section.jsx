import styles from './Section.module.css';

export default function Section({ id, label, title, accent, dark, children }) {
  return (
    <section
      id={id}
      className={styles.section}
      style={{ background: dark ? 'var(--bg2)' : 'var(--bg)' }}
    >
      <div className={styles.label}>// {label}</div>
      <h2 className={styles.title}>
        {title} <span className={styles.accent}>{accent}</span>
      </h2>
      {children}
    </section>
  );
}
