import { useState, useEffect } from 'react';
import { imageHandler } from '../utils/imageHandler';
import styles from './Hero.module.css';

const stats = [
  { num: '2+',   label: 'Years Experience' },
  { num: '8+',   label: 'Projects Delivered' },
  { num: 'v14–19', label: 'Odoo Versions' },
  { num: '4',    label: 'Companies' },
];

export default function Hero() {
  const [profileImage, setProfileImage] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    // Load profile image from localStorage on mount
    const saved = imageHandler.getImage('profileImage');
    if (saved) setProfileImage(saved);
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target?.files?.[0];
    if (!file) return;

    if (!imageHandler.isValidImage(file)) {
      alert('Please upload a valid image (JPEG, PNG, GIF, WebP) under 5MB');
      return;
    }

    try {
      const result = await imageHandler.saveImage('profileImage', file);
      setProfileImage(result);
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      handleImageUpload({ target: { files: [file] } });
    }
  };

  return (
    <section className={styles.hero} id="home">
      <div className={styles.grid} />
      <div className={styles.glow} />

      {/* floating code lines */}
      <span className={styles.code} style={{top:'18%',left:'58%'}}>class CustomModule(models.Model):</span>
      <span className={styles.code} style={{top:'26%',left:'61%'}}>    _inherit = 'sale.order'</span>
      <span className={styles.code} style={{top:'34%',left:'59%'}}>    @api.onchange('partner_id')</span>
      <span className={styles.code} style={{top:'72%',left:'57%'}}>env['account.move'].search([])</span>
      <span className={styles.code} style={{top:'80%',left:'60%'}}>xml_id = 'module.report_template'</span>

      <div className={styles.content}>
        {/* Avatar */}
        <div className={styles.avatarWrap}>
          <div 
            className={`${styles.avatar} ${isDragging ? styles.dragging : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {profileImage ? (
              <>
                <img 
                  src={profileImage} 
                  alt="Profile" 
                  className={styles.avatarImg}
                />
                <div className={styles.avatarRing} />
              </>
            ) : (
              <>
                <span className={styles.avatarInitials}>SF</span>
                <div className={styles.avatarRing} />
              </>
            )}
            <label className={styles.avatarUpload}>
              <span>📷</span>
              <small>{profileImage ? 'Change' : 'Add'} Photo</small>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
                aria-label="Upload profile image"
              />
            </label>
          </div>
        </div>

        <div className={styles.badge}>
          <span className={styles.dot} /> Available for new opportunities
        </div>

        <h1 className={styles.h1}>
          <span className={styles.name}>Sher Fayaz</span>
          <span className={styles.role}>Odoo Developer</span>
        </h1>

        <p className={styles.sub}>
          Building powerful <strong>ERP solutions</strong> with Python & Odoo.
          2+ years crafting custom modules, automating workflows, and turning
          complex business requirements into clean, scalable code.
        </p>

        <div className={styles.cta}>
          <a href="#projects" className={styles.btnPrimary}>View My Work →</a>
          <a href="#contact"  className={styles.btnOutline}>Get In Touch</a>
        </div>

        <div className={styles.stats}>
          {stats.map(s => (
            <div key={s.label}>
              <div className={styles.statNum}>{s.num}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
