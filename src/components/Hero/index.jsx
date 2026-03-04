import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { FaGithub, FaLinkedin, FaInstagram, FaDownload, FaEnvelope } from 'react-icons/fa';
import styles from './style.module.scss';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className={styles.hero} id="home">
      <div className={`container ${styles.container}`}>
        <h1 className={`fade-in-up ${styles.title}`}>
          {t.header.name} <br />
          <span className="title-neon">{t.hero.title}</span>
        </h1>
        
        <p className={`fade-in-up ${styles.subtitle}`} style={{ animationDelay: '0.2s' }}>
          {t.hero.subtitle}
        </p>
        
        <div className={`fade-in-up ${styles.buttons}`} style={{ animationDelay: '0.4s' }}>
          <a 
            href={t.hero.cvLink} 
            download 
            className="btn-neon" 
            aria-label="Download CV"
          >
            <FaDownload style={{ marginRight: '8px' }} />
            {t.hero.downloadCv}
          </a>
          <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="btn-neon" aria-label="Contact via WhatsApp">
            <FaEnvelope style={{ marginRight: '8px' }} />
            {t.hero.contact}
          </a>
        </div>

        <div className={`fade-in-up ${styles.socialLinks}`} style={{ animationDelay: '0.6s' }}>
          <a href="https://www.linkedin.com/in/giovana-aride-24759b28a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="https://github.com/giovanaaride" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
