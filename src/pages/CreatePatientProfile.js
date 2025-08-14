import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './CreatePatientProfile.css'; // Renamed CSS file

const CreatePatientProfile = () => {
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [contact, setContact] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [currentCondition, setCurrentCondition] = useState('Stable');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:5000/api/patient/create',
        { fullName, gender, age, contact, medicalHistory, currentCondition },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert('Patient profile created successfully');
      navigate('/dashboard');
    } catch (err) {
      console.error('Error creating patient profile:', err);
      setError('Failed to create patient profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-patient-container">
      <h2>Create Patient Profile</h2>
      {error && <p className="error-message">{error}</p>}
      <form className="patient-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Jane Doe"
            required
          />
        </div>
        <div className="form-group">
          <label>Gender</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            required
          >
            <option value="">Select Gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label>Age</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="e.g., 35"
            required
          />
        </div>
        <div className="form-group">
          <label>Contact Number</label>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="e.g., +91 98765 43210"
            required
          />
        </div>
        <div className="form-group">
          <label>Medical History</label>
          <textarea
            value={medicalHistory}
            onChange={(e) => setMedicalHistory(e.target.value)}
            placeholder="e.g., Diabetes, Hypertension"
            rows="3"
          ></textarea>
        </div>
        <div className="form-group">
          <label>Current Condition</label>
          <select
            value={currentCondition}
            onChange={(e) => setCurrentCondition(e.target.value)}
          >
            <option value="Stable">Stable</option>
            <option value="Critical">Critical</option>
            <option value="Recovering">Recovering</option>
          </select>
        </div>
        <button className="submit-button" type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Profile'}
        </button>
      </form>
    </div>
  );
};

export default CreatePatientProfile;
