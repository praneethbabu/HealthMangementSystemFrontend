import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './ServicesPage.css';

const services = [
  {
    title: 'Routine Check-ups',
    description: 'Regular health evaluations to keep your pet in top shape.',
    icon: '🩺',
  },
  {
    title: 'Vaccinations',
    description: 'Keep your pets protected with up-to-date vaccinations.',
    icon: '💉',
  },
  {
    title: 'Diagnostic Tests',
    description: 'Advanced diagnostics to detect issues early.',
    icon: '🔬',
  },
  {
    title: 'Emergency Care',
    description: 'Fast-response care for urgent pet health needs.',
    icon: '🚨',
  },
  {
    title: 'Diet & Nutrition',
    description: 'Personalized plans for healthy eating habits.',
    icon: '🥗',
  },
  {
    title: 'Pet Wellness Plans',
    description: 'Subscription-based plans for ongoing care and tracking.',
    icon: '📅',
  },
];

const ServicesPage = () => {
  return (
    <div className="services-page">
      <Navbar />
      <div className="services-hero">
        <h1>Our Services</h1>
        <p>Comprehensive care tailored to your pet’s needs</p>
      </div>

      <div className="services-container">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default ServicesPage;
