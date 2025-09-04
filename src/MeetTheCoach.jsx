import React from 'react';
import styles from './MeetTheCoach.module.css';
import coachImage from './images/coach.jpeg'; // Path to your coach image

const MeetTheCoach = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Meet the Coach</h2>
        <p className={styles.text}>
          We believe having a great coach is a game-changer. Our certified trainers are more than just instructors—they're mentors, motivators, and partners in your fitness journey. They are committed to helping you break barriers, achieve new personal bests, and develop a lifestyle you can be proud of.
        </p>
        <p className={styles.text}>
          Every workout is designed with care, knowledge, and an understanding of what it takes to get real results.
        </p>
        <button className={styles.button}>Get started with a coach</button>
      </div>
      <div className={styles.imageContainer}>
        <img src={coachImage} alt="Head coach smiling and giving a thumbs up" className={styles.coachImage} />
      </div>
    </section>
  );
};

export default MeetTheCoach;