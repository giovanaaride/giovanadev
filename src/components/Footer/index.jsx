import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import styles from './style.module.scss';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>{t.footer.text}</p>
      </div>
    </footer>
  );
};

export default Footer;
