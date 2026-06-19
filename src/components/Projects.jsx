import { useEffect, useRef } from 'react';
import Section from './Section';
import styles from './Projects.module.css';

const projects = [
  { icon:'🏘️', name:'P.E.C.H.S. Valancia',       tags:['Odoo','Accounting','HR & Payroll','QWeb'],         desc:'ERP for a Lahore housing society. Customized accounting, billing, HR, payroll, leasing, approvals with withholding tax, installment plans, and compliance-driven financial controls.' },
  { icon:'🛒', name:'United Al Zehra (UZStore)',  tags:['Odoo 18','eCommerce','Tawani Payment','Bilingual'], desc:'Oman-based e-commerce platform. Customized product, inventory and order modules, built bi-lingual reports, implemented approval systems and payment integration.' },
  { icon:'💼', name:'Marketplace (Haug North America)', tags:['Auto-Invoicing','Email Templates','Migration'],  desc:'Odoo system customization and module migrations. Implemented auto-invoicing workflows and custom reporting solutions to improve operational efficiency.' },
  { icon:'🪨', name:'Mariana Minerals',           tags:['Approval Workflows','PDF Reports','XLSX'],          desc:'Multi-level approval workflows across Sales, Purchase, and Accounting with automated PDF/XLSX reporting for transparency and compliance.' },
  { icon:'🍽️', name:'Orbital Kitchens',          tags:['Ramp Integration','Financial Workflow','XLSX'],     desc:'ERP customization with PDF and XLSX reporting. Implemented Ramp integrations to automate transaction syncing and enhance financial workflow efficiency.' },
  { icon:'🏠', name:'Purehome',                   tags:['Bill.com','MRP','Inventory'],                      desc:'Custom modules for MRP and Inventory Management. Integrated Bill.com to streamline financial and operational processes.' },
  { icon:'☁️', name:'Cloud ERP',                  tags:['Asset Management','Automation','Reports'],         desc:'Custom modules and Asset Management integrations with automated PDF and XLSX reporting. Focused on process automation and structured reporting.' },
  { icon:'🧹', name:'Instacare Pro Cleaning',     tags:['Custom Modules','Website Enhancement','Reports'],   desc:'Odoo development for a cleaning management platform. Built custom modules, customized existing ones, and enhanced the website to improve user experience.' },
];

export default function Projects() {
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
    <Section id="projects" label="what I've built" title="Featured" accent="Projects">
      <div className={styles.grid}>
        {projects.map(({ icon, name, desc, tags }, i) => (
          <div
            key={name}
            className={`${styles.card} reveal`}
            ref={el => refs.current[i] = el}
            style={{ transitionDelay: `${i * 0.07}s` }}
          >
            <div className={styles.icon}>{icon}</div>
            <div className={styles.name}>{name}</div>
            <p className={styles.desc}>{desc}</p>
            <div className={styles.tags}>
              {tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
