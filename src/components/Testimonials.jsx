import { useEffect, useRef } from 'react';
import Section from './Section';
import styles from './Testimonials.module.css';

const testimonials = [
  { initials:'MK', name:'Management Team', role:'ONPOINT XS – Client', text:'Sher delivered an exceptional ERP implementation for Valancia Town. His ability to translate complex society-specific requirements into clean Odoo solutions was genuinely impressive.' },
  { initials:'NL', name:'Tech Lead',       role:'Nodlays',             text:'Sher was instrumental in our Odoo 16 to 19 migration. He acted as a true techno-functional bridge, communicated clearly with stakeholders, and always delivered on time.' },
  { initials:'GS', name:'Senior Developer', role:'Galaxy Solutions ITC', text:'From intern to full developer, Sher showed exceptional growth. His custom QWeb reports and module customizations were always precise, well-structured, and properly documented.' },
];

export default function Testimonials() {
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
    <Section id="testimonials" label="what others say" title="Testi" accent="monials" dark>
      <div className={styles.grid}>
        {testimonials.map(({ initials, name, role, text }, i) => (
          <div
            key={name}
            className={`${styles.card} reveal`}
            ref={el => refs.current[i] = el}
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <p className={styles.text}>{text}</p>
            <div className={styles.author}>
              <div className={styles.avatar}>{initials}</div>
              <div>
                <div className={styles.name}>{name}</div>
                <div className={styles.role}>{role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
