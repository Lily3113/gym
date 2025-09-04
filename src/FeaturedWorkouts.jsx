import React from 'react';
import styles from './FeaturedWorkouts.module.css';
import workout1 from './images/workout1.jpeg'; // Path to your workout image 1
import workout2 from './images/workout2.jpeg'; // Path to your workout image 2
import workout3 from './images/workout3.jpeg'; // Path to your workout image 3

const FeaturedWorkouts = () => {
  return (
    <section className={styles.container}>
      <div className={styles.imageStack}>
        <img src={workout1} alt="Workout" className={styles.image1} />
        <img src={workout2} alt="Workout" className={styles.image2} />
        <img src={workout3} alt="Workout" className={styles.image3} />
      </div>
      <div className={styles.content}>
        <h2 className={styles.title}>Featured Workouts</h2>
        <p className={styles.text}>
          Explore a variety of carefully curated workouts designed for every fitness level and goal.
        </p>
        <ul className={styles.list}>
          <li>Yoga & Pilates - Flexibility & core strength</li>
          <li>HIIT - Burn calories & boost energy</li>
          <li>Strength Training - Build muscle & endurance</li>
        </ul>
        <button className={styles.button}>Explore more</button>
      </div>
    </section>
  );
};

export default FeaturedWorkouts;