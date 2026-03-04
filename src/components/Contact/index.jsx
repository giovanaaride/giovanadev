import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './style.module.scss';
import { FaPhone, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  const { t } = useLanguage();
  const revealRef = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="contact" className={`${styles.contact} reveal`} ref={revealRef}>
      <div className={`container ${styles.container}`}>
        <h2 className="title-neon fade-in-up">{t.contact.title}</h2>
        
        <div className={styles.options}>
          <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className={styles.card} aria-label="WhatsApp">
            <FaPhone className={styles.icon} />
            <span>WhatsApp</span>
          </a>
          
          <a href="mailto:Giovanaaride@gmail.com" className={styles.card} aria-label="Email">
            <FaEnvelope className={styles.icon} />
            <span>Giovanaaride@gmail.com</span>
          </a>
          
          <a href="https://www.linkedin.com/in/giovana-aride-24759b28a/" target="_blank" rel="noopener noreferrer" className={styles.card} aria-label="LinkedIn">
            <FaLinkedin className={styles.icon} />
            <span>LinkedIn</span>
          </a>
          
          <a href="https://github.com/giovanaaride" target="_blank" rel="noopener noreferrer" className={styles.card} aria-label="GitHub">
            <FaGithub className={styles.icon} />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
