import { useEffect, useRef } from 'react';
import Section from './Section';
import styles from './About.module.css';

const info = [
  { icon: '👤', key: 'Full Name',  val: 'Sher Fayaz' },
  { icon: '📍', key: 'Location',   val: 'Johar Town, Lahore, Pakistan' },
  { icon: '📧', key: 'Email',      val: 'fayazwazir470@gmail.com', href: 'mailto:fayazwazir470@gmail.com' },
  { icon: '📱', key: 'Phone',      val: '+92 335 832 1921', href: 'tel:+923358321921' },
  { icon: '🎓', key: 'Degree',     val: 'BSc Computer Science (Top Position Holder)' },
  { icon: '🔗', key: 'LinkedIn',   val: 'linkedin.com/in/sher-fayaz', href: 'https://linkedin.com/in/sher-fayaz' },
];

export default function About() {
  const refs = useRef([]);
  useEffect(() => {
    const obs = new IntersectionObserver(entries =>
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    refs.current.forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <Section id="about" label="who I am" title="About" accent="Me" dark>
      <div className={styles.grid}>
        <div className={styles.text} ref={el => refs.current[0] = el} style={{transitionDelay:'0s'}}>
          <p>I'm <strong>Sher Fayaz</strong>, a Python Odoo Developer based in Lahore. I specialize in building ERP systems that solve real business problems — from accounting and HR to inventory and CRM.</p>
          <p>With hands-on experience across <strong>Odoo v14 through v19</strong>, I've grown from an intern writing QWeb templates to leading full ERP implementations, platform migrations, and multi-company configurations.</p>
          <p>I'm a <strong>Top Position Holder</strong> in my BSc Computer Science, and I bring that same drive into every project — clean code, clear communication, and results that actually matter to the business.</p>
          <p>I speak <strong>Pushto</strong> (native), <strong>Urdu</strong> (fluent), and <strong>English</strong> (conversational), helping me work across diverse international teams.</p>
          <a href="mailto:fayazwazir470@gmail.com" className={styles.btn}>Let's Talk →</a>
        </div>

        <div className={`${styles.card} reveal`} ref={el => refs.current[1] = el} style={{transitionDelay:'0.15s'}}>
          {info.map(({ icon, key, val, href }) => (
            <div key={key} className={styles.row}>
              <div className={styles.iconBox}>{icon}</div>
              <div>
                <div className={styles.rowKey}>{key}</div>
                <div className={styles.rowVal}>
                  {href
                    ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{val}</a>
                    : val}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
