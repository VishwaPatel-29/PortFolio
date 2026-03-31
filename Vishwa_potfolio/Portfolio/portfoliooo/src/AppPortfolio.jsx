import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import HomePortfolio from './components/HomePortfolio';
import './styles/Landing.css';
import './styles/Portfolio.css';

const AppPortfolio = () => {
  const [showLanding, setShowLanding] = useState(true);

  useEffect(() => {
    // Always show landing page first
    const timer = setTimeout(() => {
      setShowLanding(false);
    }, 60000); // 60 seconds

    // Cleanup timer on component unmount
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="app-portfolio">
        <Routes>
          <Route 
            path="/" 
            element={
              showLanding ? <LandingPage /> : <Navigate to="/home" replace />
            } 
          />
          <Route path="/home" element={<HomePortfolio />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
};

export default AppPortfolio;
