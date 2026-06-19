import { useState } from 'react';
import Section from './Section';
import styles from './Contact.module.css';

const contactLinks = [
  { icon:'📧', label:'fayazwazir470@gmail.com',    href:'mailto:fayazwazir470@gmail.com' },
  { icon:'📱', label:'+92 335 832 1921',            href:'tel:+923358321921' },
  { icon:'💼', label:'linkedin.com/in/sher-fayaz', href:'https://linkedin.com/in/sher-fayaz' },
  { icon:'📍', label:'Johar Town, Lahore, Pakistan', href:null },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <Section id="contact" label="let's connect" title="Get In" accent="Touch">
      <div className={styles.wrapper}>
        <div className={styles.info}>
          <h3>Open to opportunities</h3>
          <p>Whether you need Odoo module development, full ERP implementation, third-party integration, or ongoing support — I'd love to hear about it. Let's build something great together.</p>
          <div className={styles.links}>
            {contactLinks.map(({ icon, label, href }) => (
              <a key={label} href={href || '#'} className={styles.link}
                target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span className={styles.linkIcon}>{icon}</span>
                {label}
              </a>
            ))}
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <div className={styles.group}>
              <label className={styles.label}>Name</label>
              <input type="text" className={styles.input} placeholder="John Doe" required />
            </div>
            <div className={styles.group}>
              <label className={styles.label}>Email</label>
              <input type="email" className={styles.input} placeholder="you@example.com" required />
            </div>
          </div>
          <div className={styles.group}>
            <label className={styles.label}>Subject</label>
            <input type="text" className={styles.input} placeholder="Odoo Project Inquiry" />
          </div>
          <div className={styles.group}>
            <label className={styles.label}>Message</label>
            <textarea className={styles.textarea} placeholder="Tell me about your project..." />
          </div>
          <button type="submit" className={styles.btn}>Send Message →</button>
          {sent && <p className={styles.success}>✓ Message sent! I'll get back to you soon.</p>}
        </form>
      </div>
    </Section>
  );
}
