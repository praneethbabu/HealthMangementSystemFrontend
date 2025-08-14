import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './pages/Dashboard';
import HealthUpdatesPage from './pages/HealthUpdatesPage';
import ViewHealthUpdates from './pages/ViewHealthUpdates';
import CreatePatientProfile from './pages/CreatePatientProfile';
import AddHealthUpdate from './pages/AddHealthUpdate';
import FeaturesPage from './pages/FeaturesPage';
import PlansPage from './pages/Planspage';
import SupportPage from './pages/SupportPage';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* Add more routes here as needed */}
        <Route path="/features" element={<FeaturesPage/>} />
        <Route path="/plan" element={<PlansPage/>} />
        <Route path="/support" element={<SupportPage/>} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/pet-create" element={<CreatePatientProfile />} />
        <Route path="/pet-check" element={<AddHealthUpdate />} />
        <Route path="/health-updates" element={<ViewHealthUpdates />} />
        <Route path="/healthupdates" element={<HealthUpdatesPage />} />

      </Routes>
    </Router>
  );
}

export default App;
