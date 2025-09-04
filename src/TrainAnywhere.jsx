import React from 'react';
import styles from './TrainAnywhere.module.css';
import trainAnywhereImage from './images/train-anywhere-img.jpeg';

const TrainAnywhere = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Train Anytime, Anywhere</h2>
        <p className={styles.text}>
          No matter where you are, our platform is designed to provide you with a world-class training experience. Access our extensive library of workouts on any device, from your home to the gym. Our trainers are ready to guide you through every session, making fitness flexible and accessible for your busy lifestyle.
        </p>
        <button className={styles.button}>Get started</button>
      </div>
      <div className={styles.imageContainer}>
        <img src={trainAnywhereImage} alt="Couple working out together" className={styles.mainImage} />
      </div>
    </section>
  );
};

export default TrainAnywhere;