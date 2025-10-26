import React from 'react';
import { FaTools, FaBuilding, FaShieldAlt, FaUsers } from 'react-icons/fa';

function Home() {
  const styles = {
    container: {
      textAlign: 'center',
      backgroundColor: '#f4f7fb',
      fontFamily: 'Arial, sans-serif',
      minHeight: '100vh',
    },
    hero: {
      background: 'linear-gradient(135deg, #004aad, #002b80)',
      color: 'white',
      padding: '10px 20px',
      borderBottomLeftRadius: '50px',
      borderBottomRightRadius: '50px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
    },
    heroTitle: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      marginBottom: '15px',
    },
    heroText: {
      fontSize: '1.2rem',
      maxWidth: '700px',
      margin: '0 auto 25px auto',
      lineHeight: '1.6',
    },
    heroButton: {
      backgroundColor: '#ffcc00',
      color: '#004aad',
      padding: '12px 28px',
      border: 'none',
      borderRadius: '25px',
      fontWeight: 'bold',
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'background 0.3s, transform 0.3s',
    },
    featuresSection: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '25px',
      padding: '60px 20px',
      marginTop: '20px',
    },
    card: {
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
      padding: '30px',
      transition: 'transform 0.3s, box-shadow 0.3s',
    },
    cardHover: {
      transform: 'translateY(-10px)',
      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.2)',
    },
    icon: {
      fontSize: '50px',
      color: '#004aad',
      marginBottom: '15px',
    },
    cardTitle: {
      color: '#004aad',
      fontSize: '1.3rem',
      fontWeight: 'bold',
      marginBottom: '10px',
    },
    cardText: {
      color: '#555',
      fontSize: '1rem',
      lineHeight: '1.6',
    },
  };

  // Add hover animation for feature cards
  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = styles.cardHover.transform;
    e.currentTarget.style.boxShadow = styles.cardHover.boxShadow;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = styles.card.boxShadow;
  };

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>🏠 Welcome to Our Housing Society</h1>
        <p style={styles.heroText}>
          A smart and secure way to manage your community — explore maintenance, real estate, and security services all in one place.
        </p>
        <button
          style={styles.heroButton}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#ffd633')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#ffcc00')}
        >
          Join Our Community
        </button>
      </section>

      {/* Features Section */}
      <section style={styles.featuresSection}>
        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaTools style={styles.icon} />
          <h3 style={styles.cardTitle}>Maintenance Services</h3>
          <p style={styles.cardText}>
            Get quick plumbing, electrical, and repair services from trusted professionals near you.
          </p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaBuilding style={styles.icon} />
          <h3 style={styles.cardTitle}>Real Estate</h3>
          <p style={styles.cardText}>
            Buy, sell, or rent verified properties easily with smart map integration and transparent listings.
          </p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaShieldAlt style={styles.icon} />
          <h3 style={styles.cardTitle}>Security System</h3>
          <p style={styles.cardText}>
            Stay safe with integrated 24/7 digital security monitoring for your entire community.
          </p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaUsers style={styles.icon} />
          <h3 style={styles.cardTitle}>Community Connect</h3>
          <p style={styles.cardText}>
            Engage in real-time with neighbors, get event updates, and stay informed with society news.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
