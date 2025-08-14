import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css'; // Style for a clean health system UI

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Health Management Admin Dashboard</h2>
      <div className="dashboard-grid">
        <Link to="/pet-create" className="dashboard-card">
          <span>Create Patient Profile</span>
        </Link>
        <Link to="/pet-check" className="dashboard-card">
          <span>Add Medical Check-up</span>
        </Link>
        <Link to="/health-updates" className="dashboard-card">
          <span>Add Vaccination Record</span>
        </Link>
        <Link to="/pets/add-test" className="dashboard-card">
          <span>Log Diagnostic Test</span>
        </Link>
        <Link to="/healthupdates" className="dashboard-card">
          <span>View Health Records</span>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
