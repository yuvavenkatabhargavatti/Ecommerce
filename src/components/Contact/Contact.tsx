'use client';

import React from 'react';
import styles from './Contact.module.scss';

const Contact: React.FC = () => {
  return (
    <div className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Get in touch with our team!</p>
        </div>

        <div className={styles.content}>
          <div className={styles.contactInfo}>
            <div className={styles.infoCard}>
              <div className={styles.icon}>📧</div>
              <h3>Email Us</h3>
              <p>support@shopverse.com</p>
              <p>help@shopverse.com</p>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.icon}>📞</div>
              <h3>Call Us</h3>
              <p>+1 (555) 123-4567</p>
              <p>Mon-Fri 9AM-6PM EST</p>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.icon}>💬</div>
              <h3>Live Chat</h3>
              <p>Available 24/7</p>
              <button className={styles.chatButton}>Start Chat</button>
            </div>
          </div>

          <div className={styles.contactForm}>
            <h2>Send us a message</h2>
            <form className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" required />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} required></textarea>
              </div>

              <button type="submit" className={styles.submitButton}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;