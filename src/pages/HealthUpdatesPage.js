import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './HealthUpdatesPage.css'; // Add CSS for styling

const HealthUpdatesPage = () => {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchHealthUpdates = async () => {
      setLoading(true);
      try {
        const response = await axios.get('http://localhost:5000/api/health-updates');
        setUpdates(response.data);
      } catch (error) {
        console.error('Error fetching health updates:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHealthUpdates();
  }, []);

  const handleMarkAsCompleted = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/health-updates/${id}/complete`);
      setUpdates((prevUpdates) =>
        prevUpdates.map((update) =>
          update._id === id ? { ...update, completed: true } : update
        )
      );
    } catch (error) {
      console.error('Error marking as completed:', error);
    }
  };

  const pendingUpdates = updates.filter((update) => !update.completed);

  return (
    <div className="health-updates-container">
      <h2 className="page-title">Pending Health Updates</h2>
      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <div className="updates-grid">
          {pendingUpdates.length === 0 ? (
            <p className="no-updates">No pending health updates.</p>
          ) : (
            pendingUpdates.map((update) => (
              <div key={update._id} className="update-card">
                <h4>{update.checkupName}</h4>
                <p>Date: {new Date(update.date).toLocaleDateString()}</p>
                <button
                  className="complete-btn"
                  onClick={() => handleMarkAsCompleted(update._id)}
                >
                  Mark as Completed
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default HealthUpdatesPage;
