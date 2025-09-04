import React from 'react';
import styles from './Footer.module.css';
import logo from './images/logo.png';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.column}>
          <a href="/" className={styles.logoLink}>
            {/* The image logo */}
            <img src={logo} alt="Fitness Logo" className={styles.imageLogo} />
          </a>
          <p className={styles.slogan}>Your journey starts now.</p>
          <div className={styles.socialIcons}>
            <a href="https://www.instagram.com/" className={styles.socialLink}>
              {/* Instagram Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://www.facebook.com/" className={styles.socialLink}>
              {/* Facebook Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://twitter.com/" className={styles.socialLink}>
              {/* Twitter Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.996h3.136L14.771 10.13L24 21.998h-8.08L9.658 13.902L2.502 21.998H-.582l8.604-9.876L-.003 1.996h8.283L14.043 8.358L18.901 1.996zm-2.094 17.56h1.562L6.151 4.41H4.496l12.31 15.144z"/></svg>
            </a>
          </div>
        </div>
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>Company</h4>
          <a href="#about-us" className={styles.link}>About Us</a>
          <a href="#services" className={styles.link}>Services</a>
          <a href="#pricing" className={styles.link}>Pricing</a>
          <a href="#contact" className={styles.link}>Contact</a>
        </div>
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>Support</h4>
          <a href="#help-center" className={styles.link}>Help Center</a>
          <a href="#terms-of-service" className={styles.link}>Terms of Service</a>
          <a href="#privacy-policy" className={styles.link}>Privacy Policy</a>
        </div>
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>Resources</h4>
          <a href="#blog" className={styles.link}>Blog</a>
          <a href="#workouts" className={styles.link}>Workouts</a>
          <a href="#nutrition-guides" className={styles.link}>Nutrition Guides</a>
        </div>
      </div>
      <div className={styles.copyright}>
        <p>&copy; 2024 FITNESS. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
