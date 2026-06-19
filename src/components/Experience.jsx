import { useEffect, useRef } from 'react';
import Section from './Section';
import styles from './Experience.module.css';

const jobs = [
  {
    title: 'Python Odoo Developer',
    company: 'ONPOINT XS',
    date: 'Apr 2026 – Present',
    current: true,
    desc: 'ERP implementation for Valancia Town Lahore — customizing accounting, billing, payroll, HR, and inventory modules with society-specific workflows, withholding tax, and installment plans. Delivering automation, custom reports, and role-based access controls.',
  },
  {
    title: 'Python Odoo Developer',
    company: 'Nodlays',
    date: 'Nov 2025 – Apr 2026',
    desc: 'Led platform migration from Odoo 16 to Odoo 19. Customized Sales, CRM, and HR modules. Built a recruitment & applicant tracking portal. Implemented Ramp and Asset Management integrations, automated workflows via cron jobs, and managed multi-company configurations.',
  },
  {
    title: 'Python Odoo Developer',
    company: 'Galaxy Solutions ITC',
    date: 'Feb 2025 – Nov 2025',
    desc: 'Built and customized Odoo modules (v14–v18) for fintech and consultancy clients. Created dynamic Excel and PDF reports using QWeb, XLWT, HTML, CSS, and Bootstrap. Managed version control with Git/GitHub/GitLab.',
  },
  {
    title: 'Front End & Odoo Intern',
    company: 'Galaxy Solutions ITC',
    date: 'Nov 2024 – Feb 2025',
    desc: 'Focused internship in Odoo development. Learned HTML5, CSS3, Bootstrap, XML, and Python. Assisted in developing PDF reports using QWeb and performed customizations in Sales, Purchase, Project, Contact, and HR modules using ORM methods.',
  },
  {
    title: 'Odoo Developer (Task-Based)',
    company: 'Remote – KSA',
    date: 'June 2024 – Nov 2024',
    desc: 'Self-learning Advanced Python with hands-on project development. Collaborated remotely with a senior developer on task-based Odoo projects, implementing real-world ERP solutions.',
  },
];

export default function Experience() {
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
    <Section id="experience" label="my journey" title="Work" accent="Experience" dark>
      <div className={styles.timeline}>
        {jobs.map((job, i) => (
          <div
            key={i}
            className={`${styles.item} ${job.current ? styles.current : ''} reveal`}
            ref={el => refs.current[i] = el}
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <div className={styles.dot} />
            <div className={styles.header}>
              <div>
                <div className={styles.jobTitle}>{job.title}</div>
                <div className={styles.company}>{job.company}</div>
              </div>
              <span className={`${styles.date} ${job.current ? styles.dateGreen : ''}`}>
                {job.date}
              </span>
            </div>
            <p className={styles.desc}>{job.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
