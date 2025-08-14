import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './ViewHealthUpdates.css';

const ViewHealthUpdates = () => {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUpdates = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/health-updates');
      setUpdates(res.data);
    } catch (err) {
      console.error('Error fetching updates:', err);
    } finally {
      setLoading(false);
    }
  };

  const markAsCompleted = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/health-updates/${id}/complete`);
      fetchUpdates(); // refresh list
    } catch (err) {
      console.error('Error marking as completed:', err);
    }
  };

  useEffect(() => {
    fetchUpdates();
  }, []);

  return (
    <div className="view-updates-page">
      <Navbar />
      <div className="updates-hero">
        <h2>Health Updates</h2>
        <p>Track and manage all your pet’s health records in one place</p>
      </div>

      <div className="updates-container">
        {loading ? (
          <p className="loading-text">Loading updates...</p>
        ) : updates.length === 0 ? (
          <p className="no-updates">No health updates found.</p>
        ) : (
          updates.map((update) => (
            <div key={update._id} className={`update-card ${update.completed ? 'completed' : 'pending'}`}>
              <h3>{update.checkupName}</h3>
              <p><strong>Date:</strong> {new Date(update.date).toLocaleDateString()}</p>
              <p>
                <strong>Status:</strong>{' '}
                <span className={`status-badge ${update.completed ? 'badge-completed' : 'badge-pending'}`}>
                  {update.completed ? 'Completed' : 'Pending'}
                </span>
              </p>
              {!update.completed && (
                <button className="mark-btn" onClick={() => markAsCompleted(update._id)}>
                  Mark as Completed
                </button>
              )}
            </div>
          ))
        )}
      </div>
      <Footer />
    </div>
  );
};

export default ViewHealthUpdates;
