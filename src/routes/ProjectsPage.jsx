import React, { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { projects } from '../data/projects';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import styles from '../components/Projects/style.module.scss';

const ProjectsPage = () => {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem' }} className="container">
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/" className={`btn-neon ${styles.linkBtn}`} style={{ border: 'none', padding: 0 }}>
          <FaArrowLeft /> Back to Home
        </Link>
      </div>

      <h1 className="title-neon" style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>
        {t.projects.title}
      </h1>

      <div className={styles.grid}>
        {projects.map((project, index) => (
          <article key={project.id} className={`${styles.card} fade-in-up`} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className={styles.imageWrapper}>
              <img src={project.image} alt={`Screenshot of ${project.name}`} loading="lazy" />
            </div>
            
            <div className={styles.content}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              
              <ul className={styles.techList}>
                {project.technologies.map((tech, i) => (
                  <li key={i}>{tech}</li>
                ))}
              </ul>
              
              <div className={styles.actions}>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.linkBtn} aria-label={`Live Demo of ${project.name}`}>
                  <FaExternalLinkAlt /> {t.projects.liveDemo}
                </a>
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={styles.linkBtn} aria-label={`Repository of ${project.name}`}>
                  <FaGithub /> {t.projects.repo}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
