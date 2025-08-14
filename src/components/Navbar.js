import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Make sure styles match the premium design

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">
          <Link to="/" className="navbar-brand-link">HealthHub</Link>
        </h1>
        <ul className="navbar-links">
          <li>
            <Link to="/" className="navbar-link">Home</Link>
          </li>
          <li>
            <Link to="/about" className="navbar-link">About Us</Link>
          </li>
          <li>
            <Link to="/features" className="navbar-link">Features</Link>
          </li>
          <li>
            <Link to="/plan" className="navbar-link">Plans</Link>
          </li>
          <li>
            <Link to="/support" className="navbar-link">Support</Link>
          </li>
          <li>
            <Link to="/login" className="navbar-link login-btn">Login</Link>
          </li>
          <li>
            <Link to="/register" className="navbar-link signup-btn">Sign Up</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
