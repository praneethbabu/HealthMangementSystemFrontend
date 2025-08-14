import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="hero-content">
          <h1>About HealthHub</h1>
          <p>Redefining care through intelligent health management.</p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <h2>Our Mission</h2>
          <p>
            HealthHub is committed to empowering individuals and healthcare providers with a unified, intelligent platform to manage health efficiently and securely. We bridge the gap between digital technology and personalized care to build healthier futures.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <h2>Core Values</h2>
          <ul>
            <li>💎 Patient-Centered Innovation</li>
            <li>🔐 Data Privacy & Trust</li>
            <li>🌐 Accessibility & Inclusivity</li>
            <li>💡 Continuous Learning & Adaptability</li>
            <li>📊 Evidence-Based Decisions</li>
          </ul>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <h2>Why We Exist</h2>
          <p>
            In a world of fragmented health systems, HealthHub offers a connected, comprehensive solution. From preventive care and diagnostics to treatment and wellness, we streamline healthcare journeys while ensuring dignity, security, and simplicity at every step.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
