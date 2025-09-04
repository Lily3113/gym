import React from 'react';
import styles from './WhyChooseUs.module.css';

const WhyChooseUs = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Why Choose Us?</h2>
        <p className={styles.text}>
          We welcome our athletes to a community of like-minded people dedicated to a healthy lifestyle. Here's why we're the perfect fit for you.
        </p>
      </div>
      <div className={styles.cardGrid}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Expert Coaches</h3>
          <p className={styles.cardText}>
            Our certified trainers bring years of experience and passion to help you achieve your goals.
          </p>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Personalized Plans</h3>
          <p className={styles.cardText}>
            We create customized workout and nutrition plans tailored to your unique needs.
          </p>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Community Support</h3>
          <p className={styles.cardText}>
            Join our vibrant community and get the motivation you need to stay on track.
          </p>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Progress Tracking</h3>
          <p className={styles.cardText}>
            Monitor your performance, celebrate milestones, and see your hard work pay off.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;