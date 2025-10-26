import React from 'react';
import { FaTools, FaShieldAlt, FaBuilding, FaComments } from 'react-icons/fa';

function Services() {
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
    servicesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
      gap: '25px',
      margin: '50px 0',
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
      fontSize: '45px',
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
  };

  // Hover effect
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
      {/* Simplified Header */}
      <h2 style={styles.headerTitle}>
        Our <span style={styles.highlight}>Services</span>
      </h2>
      <p style={styles.headerText}>
        We provide reliable, technology-driven services to make life in your housing society smoother,
        safer, and more connected.
      </p>

      {/* Services Grid */}
      <section style={styles.servicesGrid}>
        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaTools style={styles.icon} />
          <h4 style={styles.cardTitle}>Plumbing & Electrical</h4>
          <p style={styles.cardText}>
            Get expert help for plumbing, electrical, and repair tasks right at your doorstep with trusted professionals.
          </p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaShieldAlt style={styles.icon} />
          <h4 style={styles.cardTitle}>Security Monitoring</h4>
          <p style={styles.cardText}>
            Our integrated security system ensures 24/7 protection with smart surveillance and instant alerts.
          </p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaBuilding style={styles.icon} />
          <h4 style={styles.cardTitle}>Real Estate Management</h4>
          <p style={styles.cardText}>
            Buy, sell, or rent properties seamlessly with verified listings and transparent digital processes.
          </p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaComments style={styles.icon} />
          <h4 style={styles.cardTitle}>Complaint Handling</h4>
          <p style={styles.cardText}>
            Submit, track, and resolve complaints easily — ensuring every resident’s concern is handled quickly.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Services;
