import React from 'react';
import './FeaturesPage.css'; // Ensure to add styles for this page

const featuresData = [
  {
    title: 'Advanced Analytics',
    description: 'Our platform provides real-time data analytics, empowering users to make data-driven decisions with confidence.',
    icon: '📊',
  },
  {
    title: 'Seamless Integration',
    description: 'Integrate seamlessly with existing tools and systems. API support for all major platforms.',
    icon: '🔗',
  },
  {
    title: 'User-Centric Interface',
    description: 'A beautifully designed, intuitive interface that is simple to use and easy to navigate.',
    icon: '🎨',
  },
  {
    title: 'Top Security',
    description: 'State-of-the-art security protocols ensuring your data is safe and protected at all times.',
    icon: '🔒',
  },
  {
    title: 'Scalability',
    description: 'Our platform grows with you. Handle massive data loads and user traffic with ease.',
    icon: '📈',
  },
  {
    title: '24/7 Support',
    description: 'Our dedicated support team is available around the clock to ensure smooth operations.',
    icon: '🛠️',
  },
];

const FeaturesPage = () => {
  return (
    <div className="features-page-container">
      <div className="hero-section">
        <h1 className="hero-title">Key Features</h1>
        <p className="hero-description">
          Discover the powerful tools and features designed to elevate your experience.
        </p>
      </div>
      <div className="features-list">
        {featuresData.map((feature, index) => (
          <div key={index} className="feature-item">
            <div className="feature-icon">{feature.icon}</div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesPage;
