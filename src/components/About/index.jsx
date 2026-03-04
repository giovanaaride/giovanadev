import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiHtml5, SiSass, SiFigma } from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import Modal from '../Modal';
import styles from './style.module.scss';

const About = () => {
  const { t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const revealRef = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

  const technologies = [
    { name: 'JavaScript', icon: <SiJavascript color="#F7DF1E" /> },
    { name: 'TypeScript', icon: <SiTypescript color="#3178C6" /> },
    { name: 'React.js', icon: <SiReact color="#61DAFB" /> },
    { name: 'Next.js', icon: <SiNextdotjs className={styles.nextIcon} /> },
    { name: 'HTML', icon: <SiHtml5 color="#E34F26" /> },
    { name: 'CSS', icon: <FaCss3Alt color="#1572B6" /> },
    { name: 'Sass', icon: <SiSass color="#CC6699" /> },
    { name: 'Figma', icon: <SiFigma color="#F24E1E" /> },
  ];

  return (
    <section id="about" className={`${styles.about} reveal`} ref={revealRef}>
      <div className={`container ${styles.container}`}>
        
        <div className={styles.headerRow}>
          <h2 className="title-neon">
            {t.about.rolePrefix} <br/>
            <span style={{ fontSize: '0.8em', color: 'inherit' }}>{t.about.roleSuffix}</span>
          </h2>
        </div>

        <div className={styles.contentRow}>
          <div className={styles.leftCol}>
            <p>{t.about.description}</p>
            
            <button 
              className={`btn-neon ${styles.modalTrigger}`} 
              onClick={() => setIsModalOpen(true)}
              aria-label="Open About This Website"
            >
              {t.about.siteTitle}
            </button>
          </div>

          <div className={styles.rightCol}>
            <h3>Skills & Technologies</h3>
            <div className={styles.techGrid}>
              {technologies.map((tech, index) => (
                <div key={index} className={styles.techCard}>
                  <span className={styles.icon}>{tech.icon}</span>
                  <span className={styles.name}>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Modal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          title={t.about.siteTitle}
        >
          <p>{t.about.siteDescription}</p>
        </Modal>
        
      </div>
    </section>
  );
};

export default About;
