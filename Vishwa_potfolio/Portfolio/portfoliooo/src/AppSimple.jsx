import React, { useEffect, useState } from 'react';
import LandingPage from './components/LandingPage';
import HomePortfolio from './components/HomePortfolio';
import './styles/Landing.css';
import './styles/Portfolio.css';

const AppSimple = () => {
  const [showLanding, setShowLanding] = useState(true);

  useEffect(() => {
    console.log('AppSimple mounted, showLanding:', showLanding);
    
    // Always show landing page first for 60 seconds
    const timer = setTimeout(() => {
      console.log('Timer fired, switching to home');
      setShowLanding(false);
    }, 60000); // 60 seconds

    // Cleanup timer on component unmount
    return () => {
      console.log('Cleanup timer');
      clearTimeout(timer);
    };
  }, []);

  console.log('Rendering, showLanding:', showLanding);

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      margin: 0, 
      padding: 0,
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)'
    }}>
      {showLanding ? (
        <div style={{ width: '100%', height: '100%' }}>
          <LandingPage />
        </div>
      ) : (
        <div style={{ width: '100%', height: '100%' }}>
          <HomePortfolio />
        </div>
      )}
    </div>
  );
};

export default AppSimple;
