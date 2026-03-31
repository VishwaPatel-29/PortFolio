import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import '../styles/Home.css';
import '../styles/Portfolio.css';

const HomePortfolio = () => {
  const { theme } = useTheme();

  return (
    <section className="home-section" style={{ backgroundColor: theme.bg, color: theme.text }}>
      <div className="home-container">
        <div className="home-content">
          <div className="home-text">
            <div className="welcome-text">
              <span className="greeting" style={{ color: theme.accent }}>
                Hello, I'm
              </span>
              <h1 className="name-heading">Vishwa Patel</h1>
              <p className="tagline" style={{ color: theme.textSecondary }}>
                Full Stack Developer | Web Designer | Creative Coder
              </p>
              <p className="description" style={{ color: theme.textSecondary }}>
                I love building beautiful and functional web applications. 
                With expertise in React, Node.js, and modern web technologies, 
                I transform ideas into elegant digital solutions.
              </p>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/VishwaPatel-29"
                className="social-icon"
                style={{ color: theme.accent }}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/vishwa-patel-8664473a0/"
                className="social-icon"
                style={{ color: theme.accent }}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="mailto:vishwa29patel.cg@gmail.com"
                className="social-icon"
                style={{ color: theme.accent }}
                title="Email"
              >
                <FaEnvelope size={20} />
              </a>
              <a
                href="https://www.youtube.com/@VishwaPatel-29"
                className="social-icon"
                style={{ color: theme.accent }}
                target="_blank"
                rel="noopener noreferrer"
                title="YouTube"
              >
                <FaTwitter size={20} />
              </a>
            </div>
          </div>

          <div className="home-image">
            <div
              className="image-container"
              style={{
                borderColor: theme.accent,
                boxShadow: `0 0 30px ${theme.shadow}`,
              }}
            >
              <img
                src="https://res.cloudinary.com/dojjfvya3/image/upload/v1773160105/224971540_i5qvzd.jpg"
                alt="Vishwa Patel"
                className="profile-image"
              />
            </div>
          </div>
        </div>

        <div className="scroll-indicator" style={{ color: theme.accent }}>
          <p>Scroll to explore</p>
          <div className="mouse">
            <div className="wheel"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePortfolio;
