import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { FaGithub, FaLinkedin, FaInstagram, FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';
import styles from './style.module.scss';
import { Link } from 'react-router-dom';

const Header = () => {
  const { t, toggleLanguage, language } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('/#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Basic Scroll Spy logic
      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 150; // Offset for header

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveHash(`/#${section}`);
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Remove Feedback from main nav to keep it clean, but keep Contact
  const navLinks = [
    { name: t.nav.home, href: '/#home' },
    { name: t.nav.about, href: '/#about' },
    { name: t.nav.projects, href: '/#projects' },
    { name: t.nav.contact, href: '/#contact' },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.logo}>
          <Link to="/">Giovana Aride</Link>
        </div>

        <nav className={`${styles.navContent} ${isMenuOpen ? styles.navOpen : ''}`}>
          <ul className={styles.navList}>
            {navLinks.map((link, i) => (
              <li key={i} style={{ '--i': i }} className={`${styles.navItem} ${activeHash === link.href ? styles.active : ''}`}>
                <a 
                  href={link.href} 
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveHash(link.href);
                  }}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.controls} style={{ '--i': navLinks.length }}>
            <button className={styles.iconBtn} onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </button>
            <button className={styles.langBtn} onClick={toggleLanguage} aria-label="Toggle Language">
              {language === 'pt' ? 'EN' : 'PT'}
            </button>
          </div>

          {/* Socials now only show on mobile nav via CSS */}
          <div className={`${styles.socials} ${styles.mobileOnly}`} style={{ '--i': navLinks.length + 1 }}>
            <a href="https://www.linkedin.com/in/giovana-aride-24759b28a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://github.com/giovanaaride" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
          </div>

          <a href="#contact" className={`btn-neon ${styles.contactBtn}`} onClick={() => setIsMenuOpen(false)} style={{ '--i': navLinks.length + 2 }}>
            {t.header.contact}
          </a>
        </nav>

        <button className={styles.mobileToggle} onClick={toggleMenu} aria-label="Toggle Menu">
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
};

export default Header;
