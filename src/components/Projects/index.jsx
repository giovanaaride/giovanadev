import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { projects } from '../../data/projects';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './style.module.scss';

const Projects = () => {
  const { t } = useLanguage();
  const revealRef = useScrollReveal({ threshold: 0.1 });
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);

  return (
    <section id="projects" className={`${styles.projects} reveal`} ref={revealRef}>
      <div className={`container ${styles.container}`}>
        <h2 className="title-neon fade-in-up">{t.projects.title}</h2>
        
        <div className={styles.grid}>
          {featuredProjects.map((project, index) => (
            <article key={project.id} className={`${styles.card} fade-in-up`} style={{ animationDelay: `${index * 0.2}s` }}>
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

        <div className={styles.moreContainer}>
          <Link to="/projects" className={`btn-neon ${styles.moreBtn}`}>
            {t.projects.more}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
