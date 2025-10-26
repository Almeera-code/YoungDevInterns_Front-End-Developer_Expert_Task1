import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

function Contact() {
  const styles = {
    container: {
      textAlign: 'center',
      padding: '50px 20px',
      backgroundColor: '#f4f7fb',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif',
    },
    headerTitle: {
      fontSize: '2rem',
      color: '#004aad',
      marginBottom: '10px',
    },
    highlight: {
      color: '#004aad',
    },
    headerText: {
      fontSize: '1.1rem',
      color: '#555',
      maxWidth: '800px',
      margin: '0 auto 40px auto',
      lineHeight: '1.6',
    },
    contactGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
      gap: '25px',
      margin: '40px 0',
      padding: '0 20px',
    },
    card: {
      background: 'white',
      borderRadius: '15px',
      boxShadow: '0 3px 8px rgba(0, 0, 0, 0.1)',
      padding: '25px',
      transition: 'transform 0.3s, box-shadow 0.3s',
    },
    icon: {
      fontSize: '40px',
      color: '#004aad',
      marginBottom: '10px',
    },
    cardTitle: {
      color: '#004aad',
      marginBottom: '10px',
      fontSize: '1.2rem',
      fontWeight: 'bold',
    },
    cardText: {
      color: '#555',
      fontSize: '0.95rem',
      lineHeight: '1.5',
    },
    formContainer: {
      background: 'white',
      maxWidth: '600px',
      margin: '50px auto 0 auto',
      borderRadius: '15px',
      boxShadow: '0 3px 10px rgba(0, 0, 0, 0.1)',
      padding: '30px',
    },
    formGroup: {
      marginBottom: '15px',
      textAlign: 'left',
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      color: '#004aad',
      fontWeight: 'bold',
    },
    input: {
      width: '100%',
      padding: '10px',
      borderRadius: '8px',
      border: '1px solid #ccc',
      outline: 'none',
    },
    textarea: {
      width: '100%',
      height: '100px',
      padding: '10px',
      borderRadius: '8px',
      border: '1px solid #ccc',
      outline: 'none',
      resize: 'none',
    },
    button: {
      backgroundColor: '#004aad',
      color: 'white',
      padding: '10px 20px',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: 'bold',
      fontSize: '1rem',
      marginTop: '10px',
    },
    buttonHover: {
      backgroundColor: '#003080',
    },
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = 'translateY(-5px)';
    e.currentTarget.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.15)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 3px 8px rgba(0, 0, 0, 0.1)';
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <h2 style={styles.headerTitle}>
        Get in <span style={styles.highlight}>Touch</span>
      </h2>
      <p style={styles.headerText}>
        We’d love to hear from you! Whether you have questions, suggestions, or need help,
        our team is always here to assist you.
      </p>

      {/* Contact Info Grid */}
      <section style={styles.contactGrid}>
        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaPhoneAlt style={styles.icon} />
          <h4 style={styles.cardTitle}>Phone</h4>
          <p style={styles.cardText}>+92 300 1234567</p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaEnvelope style={styles.icon} />
          <h4 style={styles.cardTitle}>Email</h4>
          <p style={styles.cardText}>support@housingsociety.com</p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaMapMarkerAlt style={styles.icon} />
          <h4 style={styles.cardTitle}>Address</h4>
          <p style={styles.cardText}>123 Housing Avenue, City Housing, Pakistan</p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaClock style={styles.icon} />
          <h4 style={styles.cardTitle}>Office Hours</h4>
          <p style={styles.cardText}>Mon - Fri: 9:00 AM - 6:00 PM</p>
        </div>
      </section>

     
    </div>
  );
}

export default Contact;
