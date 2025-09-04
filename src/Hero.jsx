import React from 'react';
import styles from './Hero.module.css';
import heroImage from './images/hero-img.png';
import splashImage from './images/splash.jpeg'; // Add this line

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>Transform Your Fitness Journey From Anywhere</h1>
        <p className={styles.heroText}>
          We help you find the best workout routine to suit your goals, whether you're at home or in the gym. Our expert trainers are with you every step of the way.
        </p>
        <div className={styles.buttonContainer}>
          <button className={styles.primaryButton}>Get started</button>
          <button className={styles.secondaryButton}>Learn more</button>
        </div>
      </div>
      <div className={styles.heroImageContainer}>
        <img src={heroImage} alt="Person working out with weights" className={styles.heroImage} />
        <img src={splashImage} alt="Decorative splash" className={styles.splashImage} /> {/* Add this line */}
      </div>
    </section>
  );
};

export default Hero;