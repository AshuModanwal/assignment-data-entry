import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-header">
        <h1 className="home-title">Data Entry Application</h1>
        <p className="home-subtitle">Manage companies and drivers</p>
      </div>
      <div className="home-cards">
        <div className="home-card" onClick={() => navigate('/companies')}>
          <div className="card-icon">🏢</div>
          <h2 className="card-title">Company</h2>
          <p className="card-description">Manage company information and details</p>
        </div>
        <div className="home-card" onClick={() => navigate('/drivers')}>
          <div className="card-icon">🚗</div>
          <h2 className="card-title">Driver</h2>
          <p className="card-description">Manage driver profiles and information</p>
        </div>
      </div>
    </div>
  );
}

