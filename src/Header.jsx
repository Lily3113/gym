import React from 'react';
import styles from './Header.module.css';
import logo from './images/logo.png'; // Make sure the path to your logo is correct

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <img src={logo} alt="FitJourney Logo" className={styles.logoImage} />
        <span className={styles.logoText}>FitJourney</span>
      </div>
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li><a href="#home" className={styles.navLink}>Home</a></li>
          <li><a href="#program" className={styles.navLink}>Program</a></li>
          <li><a href="#about-us" className={styles.navLink}>About us</a></li>
          <li><a href="#blog" className={styles.navLink}>Blog</a></li>
          <li><a href="#contact" className={styles.navLink}>Contact</a></li>
        </ul>
      </nav>
      <button className={styles.joinButton}>Join now</button>
    </header>
  );
};

export default Header;