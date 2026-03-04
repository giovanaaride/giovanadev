import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import styles from './style.module.scss';

const testimonials = [
  {
    id: 1,
    name: 'Carlos Oliveira',
    project: 'E-commerce Dashboard',
    text: 'A Giovana entregou um painel administrativo incrível. O design em dark mode ficou perfeito e a performance da aplicação superou nossas expectativas. Excelente profissional!',
    stars: 5,
    image: 'https://via.placeholder.com/150/2a0a4a/c026d3?text=CO'
  },
  {
    id: 2,
    name: 'Mariana Santos',
    project: 'Task Management App',
    text: 'Trabalhar com a Giovana foi uma ótima experiência. Ela captou perfeitamente a nossa necessidade e criou uma interface super intuitiva e fácil de usar. Recomendo muito!',
    stars: 5,
    image: 'https://via.placeholder.com/150/2a0a4a/c026d3?text=MS'
  },
  {
    id: 3,
    name: 'Roberto Fernandes',
    project: 'Weather App',
    text: 'O nível de detalhe e cuidado com a responsividade que ela colocou no projeto fez toda a diferença. O site funciona perfeitamente em qualquer dispositivo móvel.',
    stars: 5,
    image: 'https://via.placeholder.com/150/2a0a4a/c026d3?text=RF'
  }
];

const Feedback = () => {
  const { t } = useLanguage();
  const revealRef = useScrollReveal({ threshold: 0.1 });
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section id="feedback" className={`${styles.feedback} reveal`} ref={revealRef}>
      <div className={`container ${styles.container}`}>
        <h2 className="title-neon">{t.feedback.title}</h2>
        
        <div className={styles.carouselContainer}>
          <button className={styles.navBtn} onClick={prevSlide} aria-label="Previous Testimonial">
            <FaChevronLeft />
          </button>

          <div className={styles.viewport}>
            <div 
              className={styles.track} 
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((item) => (
                <div key={item.id} className={styles.slide}>
                  <div className={styles.card}>
                    <FaQuoteLeft className={styles.quoteIcon} />
                    <p className={styles.text}>"{item.text}"</p>
                    
                    <div className={styles.stars}>
                      {[...Array(item.stars)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>

                    <div className={styles.author}>
                      <img src={item.image} alt={item.name} loading="lazy" />
                      <div className={styles.info}>
                        <h4>{item.name}</h4>
                        <span>{item.project}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className={styles.navBtn} onClick={nextSlide} aria-label="Next Testimonial">
            <FaChevronRight />
          </button>
        </div>

        <div className={styles.dots}>
          {testimonials.map((_, index) => (
            <button 
              key={index} 
              className={`${styles.dot} ${currentIndex === index ? styles.active : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Feedback;
