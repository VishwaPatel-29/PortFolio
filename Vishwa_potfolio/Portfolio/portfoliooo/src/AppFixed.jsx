import React, { useEffect, useState } from 'react';
import LandingPage from './components/LandingPage';
import HomePortfolio from './components/HomePortfolio';
import { motion, AnimatePresence } from 'framer-motion';
import './styles/Landing.css';
import './styles/Portfolio.css';
import './styles/Fixed.css';

const AppFixed = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Mark app as ready
    setIsReady(true);
    
    // Always show landing page first for 60 seconds
    const timer = setTimeout(() => {
      setShowLanding(false);
    }, 60000); // 60 seconds

    // Cleanup timer on component unmount
    return () => clearTimeout(timer);
  }, []);

  // Animation variants for page transitions
  const pageVariants = {
    initial: { opacity: 0 },
    in: { opacity: 1 },
    out: { opacity: 0 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5
  };

  // Show loading state if not ready
  if (!isReady) {
    return (
      <div className="app-fixed">
        <div className="loading-screen">
          <div className="loading-text">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-fixed">
      <AnimatePresence mode="wait">
        {showLanding ? (
          <motion.div
            key="landing"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            style={{ width: '100%', height: '100vh' }}
          >
            <LandingPage />
          </motion.div>
        ) : (
          <motion.div
            key="home"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            style={{ width: '100%', height: '100vh' }}
          >
            <HomePortfolio />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AppFixed;
