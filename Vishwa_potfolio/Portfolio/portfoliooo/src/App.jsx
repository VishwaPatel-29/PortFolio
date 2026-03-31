import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import AllProjects from './pages/AllProjects';
import './App.css';

function App() {
  useEffect(() => {
    // Apply theme to document element for CSS variables
    const isDark = localStorage.getItem('theme') === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, []);

  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={
              <>
                <Navbar />
                <Home />
                <About />
                <Education />
                <Skills />
                <Projects />
                <Certificates />
                <footer className="footer">
                  <p>Made With ❤️ By Vishwa Patel</p>
                </footer>
              </>
            } />
            <Route path="/projects" element={<AllProjects />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;