import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddHealthUpdate.css'; // Link to the CSS below

const AddHealthUpdate = () => {
  const [checkupName, setCheckupName] = useState('');
  const [date, setDate] = useState('');
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!checkupName || !date) {
      alert('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:5000/api/health-updates',
        { checkupName, type: 'Check-up', date, completed },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert('Health update added successfully!');
      navigate('/');
    } catch (err) {
      alert('Failed to add health update.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-health-container">
      <h2 className="form-title">Add Health Check-up</h2>
      <form onSubmit={handleSubmit} className="health-form">
        <div className="form-group">
          <label htmlFor="checkupName">Check-up Name</label>
          <input
            type="text"
            id="checkupName"
            value={checkupName}
            onChange={(e) => setCheckupName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={completed}
              onChange={() => setCompleted(!completed)}
            />
            Mark as Completed
          </label>
        </div>
        <button className="submit-button" type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Check-up'}
        </button>
      </form>
    </div>
  );
};

export default AddHealthUpdate;
