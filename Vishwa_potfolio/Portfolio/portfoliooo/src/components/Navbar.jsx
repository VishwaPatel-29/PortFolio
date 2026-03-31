import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { isDark, toggleTheme, theme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Update document theme attribute when theme changes
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <nav
      className="navbar"
      style={{
        backgroundColor: theme.secondBg,
        boxShadow: `0 2px 20px ${theme.shadow}`,
      }}
    >
      <div className="navbar-container">
        <div className="navbar-logo" style={{ color: theme.accent }}>
          <span className="logo-bracket">&lt;</span>
          VP
          <span className="logo-bracket">/&gt;</span>
        </div>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ color: theme.text }}
        >
          {mobileMenuOpen ? '×' : '☰'}
        </button>

        <ul
          className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}
          style={{ backgroundColor: theme.secondBg }}
        >
          <li className="nav-item">
            <a
              href="#home"
              className="nav-link"
              style={{ color: theme.text }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </a>
          </li>
          <li className="nav-item">
            <a
              href="#about"
              className="nav-link"
              style={{ color: theme.text }}
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
          </li>
          <li className="nav-item">
            <a
              href="#education"
              className="nav-link"
              style={{ color: theme.text }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Education
            </a>
          </li>
          <li className="nav-item">
            <a
              href="#skills"
              className="nav-link"
              style={{ color: theme.text }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Skills
            </a>
          </li>
          <li className="nav-item">
            <a
              href="#projects"
              className="nav-link"
              style={{ color: theme.text }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Projects
            </a>
          </li>
          <li className="nav-item">
            <a
              href="#certificates"
              className="nav-link"
              style={{ color: theme.text }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Certificates
            </a>
          </li>
        </ul>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          style={{
            backgroundColor: theme.accent,
            color: theme.bg,
          }}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDark ? '☀' : '🌙'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;