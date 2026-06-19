import { useEffect, useRef } from 'react';
import Section from './Section';
import styles from './Skills.module.css';

const skillGroups = [
  { cat: 'Core ERP',         tags: ['Odoo v14–v19','ORM','QWeb','Odoo.sh','Custom Modules'] },
  { cat: 'Backend',          tags: ['Python','OOP','PostgreSQL','SQL','Pandas','RESTful API'] },
  { cat: 'Frontend / Reports', tags: ['XML','HTML5','CSS3','Bootstrap','XLWT','PDF Reports','XLSX'] },
  { cat: 'DevOps & Tools',   tags: ['Git','GitHub','GitLab','Linux','Contabo','VS Code'] },
  { cat: 'Odoo Modules',     tags: ['Sales & CRM','Accounting','HR & Payroll','Inventory','Purchase','Project'] },
  { cat: 'Integrations',     tags: ['Bill.com','Ramp','Tawani Payment','Email Integration','Asset Management'] },
];

export default function Skills() {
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
    <Section id="skills" label="what I work with" title="Skills &" accent="Expertise">
      <div className={styles.grid}>
        {skillGroups.map(({ cat, tags }, i) => (
          <div
            key={cat}
            className={`${styles.card} reveal`}
            ref={el => refs.current[i] = el}
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            <div className={styles.cardTitle}>{cat}</div>
            <div className={styles.tags}>
              {tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
