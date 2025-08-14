import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Transforming Healthcare with <span className="brand-highlight">LifeWell</span></h1>
          <p>Your all-in-one digital health companion.</p>
          <button className="cta-button">Get Started</button>
        </div>
      </section>

      {/* How it Works */}
      <section className="how-it-works">
        <h2>How LifeWell Works</h2>
        <div className="steps-container">
          <div className="step-card">
            <img src="https://okcredit-blog-images-prod.storage.googleapis.com/2021/01/businessregisteration1.jpg" alt="Register" />
            <h3>Create Your Profile</h3>
            <p>Sign up with your health details and preferences.</p>
          </div>
          <div className="step-card">
            <img src="https://imageio.forbes.com/specials-images/imageserve/644f0d2f07402427750d1575/Blood-pressure-meter-sphygmomanomete/960x0.jpg?format=jpg&width=960" alt="Track Health" />
            <h3>Track Your Health</h3>
            <p>Log vitals, medications, appointments, and more.</p>
          </div>
          <div className="step-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW8ij3BRUMkP4ZbJrwzl27VolU6ruf_np3cg&s" alt="Insights" />
            <h3>Get AI Health Insights</h3>
            <p>Receive smart suggestions for a healthier lifestyle.</p>
          </div>
        </div>
      </section>

      {/* Image Showcase */}
      <section className="image-showcase">
        <h2>Built for Everyone</h2>
        <div className="showcase-grid">
          <img src="https://thecolonyer.com/wp-content/uploads/2022/06/Untitled-design-1.jpg" alt="Family Health" />
          <img src="https://i.pinimg.com/736x/d7/72/91/d77291c132da2ec39246fffe190278b2.jpg" alt="Health Dashboard" />
          <img src="https://i0.wp.com/www.treatathomes.com/wp-content/uploads/2022/04/home-doctor-care-1.jpg?resize=397%2C243&ssl=1" alt="Doctor Access" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
