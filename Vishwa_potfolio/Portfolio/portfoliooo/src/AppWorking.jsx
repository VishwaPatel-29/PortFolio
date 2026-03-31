import React, { useEffect, useState } from 'react';

const AppWorking = () => {
  const [showLanding, setShowLanding] = useState(true);

  useEffect(() => {
    console.log('AppWorking: showLanding =', showLanding);
    
    // Timer to switch to home after 60 seconds
    const timer = setTimeout(() => {
      console.log('Timer: Switching to home');
      setShowLanding(false);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  // Landing Page Component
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
        color: '#7877f6',
        textShadow: '0 0 20px rgba(120, 119, 246, 0.5)'
      }}>
        <span style={{ color: '#ff77c6' }}>&lt;</span> VP <span style={{ color: '#ff77c6' }}>/&gt;</span>
      </div>

      {/* Profile Image */}
      <div style={{
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        overflow: 'hidden',
        border: '3px solid transparent',
        background: 'linear-gradient(45deg, #7877f6, #ff77c6, #ffdb70)',
        padding: '3px',
        marginBottom: '3rem',
        boxShadow: '0 0 30px rgba(120, 119, 246, 0.5)'
      }}>
        <img
          src="https://res.cloudinary.com/dojjfvya3/image/upload/v1773160105/224971540_i5qvzd.jpg"
          alt="Vishwa Patel"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '50%',
            border: '3px solid #0f0f23'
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

      {/* Info */}
      <div style={{
        textAlign: 'center',
        maxWidth: '400px',
        padding: '2rem',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '20px'
      }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Vishwa Patel</h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.6' }}>
          Crafting elegant digital experiences with modern web technologies.
        </p>
      </div>
    </div>
  );

  // Home Page Component
  const HomePage = () => (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
      color: '#ffffff',
      fontFamily: 'Inter, sans-serif',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to My Portfolio</h1>
        <p style={{ fontSize: '1.2rem', color: 'rgba(255, 255, 255, 0.8)' }}>
          This is the main portfolio content.
        </p>
      </div>
    </div>
  );

  console.log('AppWorking: Rendering, showLanding =', showLanding);
  
  return (
    <div style={{ margin: 0, padding: 0 }}>
      {showLanding ? <LandingPage /> : <HomePage />}
    </div>
  );
};

export default AppWorking;
