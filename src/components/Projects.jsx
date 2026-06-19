import { useEffect, useRef, useState } from 'react';
import { imageHandler } from '../utils/imageHandler';
import Section from './Section';
import styles from './Projects.module.css';

const projects = [
  { id:'pechs', icon:'🏘️', name:'P.E.C.H.S. Valancia',       tags:['Odoo','Accounting','HR & Payroll','QWeb'],         desc:'ERP for a Lahore housing society. Customized accounting, billing, HR, payroll, leasing, approvals with withholding tax, installment plans, and compliance-driven financial controls.' },
  { id:'uzstore', icon:'🛒', name:'United Al Zehra (UZStore)',  tags:['Odoo 18','eCommerce','Tawani Payment','Bilingual'], desc:'Oman-based e-commerce platform. Customized product, inventory and order modules, built bi-lingual reports, implemented approval systems and payment integration.' },
  { id:'marketplace', icon:'💼', name:'Marketplace (Haug North America)', tags:['Auto-Invoicing','Email Templates','Migration'],  desc:'Odoo system customization and module migrations. Implemented auto-invoicing workflows and custom reporting solutions to improve operational efficiency.' },
  { id:'mariana', icon:'🪨', name:'Mariana Minerals',           tags:['Approval Workflows','PDF Reports','XLSX'],          desc:'Multi-level approval workflows across Sales, Purchase, and Accounting with automated PDF/XLSX reporting for transparency and compliance.' },
  { id:'orbital', icon:'🍽️', name:'Orbital Kitchens',          tags:['Ramp Integration','Financial Workflow','XLSX'],     desc:'ERP customization with PDF and XLSX reporting. Implemented Ramp integrations to automate transaction syncing and enhance financial workflow efficiency.' },
  { id:'purehome', icon:'🏠', name:'Purehome',                   tags:['Bill.com','MRP','Inventory'],                      desc:'Custom modules for MRP and Inventory Management. Integrated Bill.com to streamline financial and operational processes.' },
  { id:'clouderp', icon:'☁️', name:'Cloud ERP',                  tags:['Asset Management','Automation','Reports'],         desc:'Custom modules and Asset Management integrations with automated PDF and XLSX reporting. Focused on process automation and structured reporting.' },
  { id:'instacare', icon:'🧹', name:'Instacare Pro Cleaning',     tags:['Custom Modules','Website Enhancement','Reports'],   desc:'Odoo development for a cleaning management platform. Built custom modules, customized existing ones, and enhanced the website to improve user experience.' },
];

export default function Projects() {
  const refs = useRef([]);
  const fileInputs = useRef({});
  const [projectImages, setProjectImages] = useState({});
  const [hoveredProject, setHoveredProject] = useState(null);

  useEffect(() => {
    // Load all project images from localStorage
    const images = {};
    projects.forEach(p => {
      const saved = imageHandler.getImage(`projectImage_${p.id}`);
      if (saved) images[p.id] = saved;
    });
    setProjectImages(images);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(entries =>
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    refs.current.forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const handleImageUpload = async (projectId, e) => {
    const file = e.target?.files?.[0];
    if (!file) return;

    if (!imageHandler.isValidImage(file)) {
      alert('Please upload a valid image (JPEG, PNG, GIF, WebP) under 5MB');
      return;
    }

    try {
      const result = await imageHandler.saveImage(`projectImage_${projectId}`, file);
      setProjectImages(prev => ({ ...prev, [projectId]: result }));
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    }
  };

  const triggerImageUpload = (projectId) => {
    if (!fileInputs.current[projectId]) {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = (e) => handleImageUpload(projectId, e);
      fileInputs.current[projectId] = input;
    }
    fileInputs.current[projectId].click();
  };

  return (
    <Section id="projects" label="what I've built" title="Featured" accent="Projects">
      <div className={styles.grid}>
        {projects.map(({ id, icon, name, desc, tags }, i) => (
          <div
            key={id}
            className={`${styles.card} reveal`}
            ref={el => refs.current[i] = el}
            style={{ transitionDelay: `${i * 0.07}s` }}
            onMouseEnter={() => setHoveredProject(id)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            {projectImages[id] ? (
              <div className={styles.imageContainer}>
                <img src={projectImages[id]} alt={name} className={styles.projectImage} />
                <div 
                  className={styles.imageOverlay}
                  onClick={() => triggerImageUpload(id)}
                >
                  <span>📷 Change</span>
                </div>
              </div>
            ) : (
              <div 
                className={`${styles.iconBox} ${hoveredProject === id ? styles.hovered : ''}`}
                onClick={() => triggerImageUpload(id)}
              >
                <div className={styles.icon}>{icon}</div>
                <span className={styles.uploadHint}>Add Screenshot</span>
              </div>
            )}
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
