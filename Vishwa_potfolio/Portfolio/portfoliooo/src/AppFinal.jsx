import React, { useEffect, useState } from 'react';
import Home from './components/Home.jsx';
import './styles/Home.css';

const AppFinal = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);

  useEffect(() => {
    console.log('=== APPFINAL MOUNTED ===');
    console.log('Initial state: showLanding =', showLanding);
    setMounted(true);
    
    // Countdown timer
    const countdownInterval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(countdownInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    // Timer to switch to home after 60 seconds
    const timer = setTimeout(() => {
      console.log('=== 60 seconds elapsed - switching to portfolio ===');
      setShowLanding(false);
    }, 60000);

    return () => {
      console.log('=== Cleaning up timers ===');
      clearTimeout(timer);
      clearInterval(countdownInterval);
    };
  }, []);

  // Landing Page Component - INLINE, NO IMPORTS
  const LandingPage = () => (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
      color: '#ffffff',
      fontFamily: 'Inter, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Logo */}
      <div style={{
        position: 'absolute',
        top: '2rem',
        left: '2rem',
        fontFamily: 'Space Mono, monospace',
        fontSize: '1.5rem',
        fontWeight: '700',
        color: '#7877f6'
      }}>
        <span style={{ color: '#ff77c6' }}>&lt;</span> VP <span style={{ color: '#ff77c6' }}>/&gt;</span>
      </div>

      {/* Profile Image */}
      <div style={{
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        overflow: 'hidden',
        border: '3px solid #7877f6',
        marginBottom: '3rem',
        boxShadow: '0 0 30px rgba(120, 119, 246, 0.5)'
      }}>
        <img
          src="https://res.cloudinary.com/dojjfvya3/image/upload/v1773160105/224971540_i5qvzd.jpg"
          alt="Vishwa Patel"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
      </div>

      {/* Animated Skills */}
      <div style={{
        fontSize: '2.5rem',
        fontWeight: '700',
        background: 'linear-gradient(45deg, #7877f6, #ff77c6, #ffdb70)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        textAlign: 'center',
        marginBottom: '2rem'
      }}>
        Full Stack Developer
      </div>

      {/* Countdown Timer */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        right: '2rem',
        background: 'rgba(255, 255, 255, 0.1)',
        padding: '1rem',
        borderRadius: '10px',
        fontSize: '0.9rem',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{ marginBottom: '0.5rem' }}>Auto-switch in:</div>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ff77c6' }}>
          {secondsLeft}s
        </div>
      </div>
    </div>
  );

  console.log('AppFinal render: mounted =', mounted, 'showLanding =', showLanding, 'secondsLeft =', secondsLeft);
  
  if (!mounted) {
    return (
      <div style={{
        width: '100vw',
        height: '100vh',
        background: '#0f0f23',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{ margin: 0, padding: 0 }}>
      {showLanding ? <LandingPage /> : <Home />}
    </div>
  );
};

export default AppFinal;
