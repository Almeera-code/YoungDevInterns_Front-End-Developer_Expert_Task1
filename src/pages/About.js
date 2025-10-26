import React from 'react';
import { FaHandshake, FaShieldAlt, FaUsersCog, FaChartLine } from 'react-icons/fa';

function About() {
  const styles = {
    container: {
      textAlign: 'center',
      padding: '50px 20px',
      backgroundColor: '#f4f7fb',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif',
    },
    header: {
      background: '#004aad',
      color: 'white',
      borderRadius: '12px',
      padding: '40px 20px',
      marginBottom: '40px',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    },
    headerTitle: {
      fontSize: '2rem',
      marginBottom: '15px',
    },
    highlight: {
      color: '#ffcc00',
    },
    headerText: {
      fontSize: '1.1rem',
      maxWidth: '800px',
      margin: '0 auto',
      lineHeight: '1.6',
    },
    missionSection: {
      maxWidth: '900px',
      margin: '0 auto 40px',
      textAlign: 'center',
    },
    missionTitle: {
      color: '#004aad',
      fontSize: '1.6rem',
      marginBottom: '10px',
    },
    missionText: {
      color: '#444',
      lineHeight: '1.7',
      fontSize: '1.05rem',
    },
    features: {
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
    communitySection: {
      maxWidth: '800px',
      margin: '0 auto 50px',
      textAlign: 'center',
    },
    communityTitle: {
      color: '#004aad',
      fontSize: '1.6rem',
      marginBottom: '15px',
    },
    communityText: {
      color: '#444',
      fontSize: '1.05rem',
      lineHeight: '1.6',
    },
  };

  // Hover animation (for all feature cards)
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


      {/* Mission Section */}
      <section style={styles.missionSection}>
        <h3 style={styles.missionTitle}>Our Mission</h3>
        <p style={styles.missionText}>
          To simplify daily life in housing societies through digital transformation.
          We aim to build safer, smarter, and more connected communities using technology-driven solutions.
        </p>
      </section>

      {/* Features Section */}
      <section style={styles.features}>
        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaHandshake style={styles.icon} />
          <h4 style={styles.cardTitle}>Trusted Collaboration</h4>
          <p style={styles.cardText}>
            We connect residents, service providers, and management with transparency and trust.
          </p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaShieldAlt style={styles.icon} />
          <h4 style={styles.cardTitle}>Secure Environment</h4>
          <p style={styles.cardText}>
            Ensuring 24/7 digital security and privacy for all members of the community.
          </p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaUsersCog style={styles.icon} />
          <h4 style={styles.cardTitle}>Smart Management</h4>
          <p style={styles.cardText}>
            Automated systems for maintenance requests, billing, and notifications to save time.
          </p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaChartLine style={styles.icon} />
          <h4 style={styles.cardTitle}>Continuous Improvement</h4>
          <p style={styles.cardText}>
            We evolve with resident feedback to make our services better every day.
          </p>
        </div>
      </section>

      {/* Community Section */}
      <section style={styles.communitySection}>
        <h3 style={styles.communityTitle}>Why Choose Us?</h3>
        <p style={styles.communityText}>
          We believe that a connected society is a happy society.
         
        </p>
      </section>
    </div>
  );
}

export default About;
