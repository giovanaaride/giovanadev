import React, { useEffect, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import styles from './style.module.scss';
import { createPortal } from 'react-dom';

const Modal = ({ isOpen, onClose, title, children }) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setIsClosing(false);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 300); // Wait for exit animation
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen && !isClosing) return null;

  return createPortal(
    <div className={`${styles.overlay} ${isClosing ? styles.fadeOut : styles.fadeIn}`} onClick={handleBackdropClick}>
      <div className={`${styles.modal} ${isClosing ? styles.slideDown : styles.slideUp}`}>
        <div className={styles.header}>
          <h3>{title}</h3>
          <button className={styles.closeBtn} onClick={handleClose} aria-label="Close modal">
            <FaTimes />
          </button>
        </div>
        <div className={styles.content}>
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;
