import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import '../styles/About.css';

const About = () => {
  const { theme } = useTheme();

  const TerminalCard = () => {
    const [displayedText, setDisplayedText] = useState([]);
    const [currentLine, setCurrentLine] = useState(0);
    const [isTyping, setIsTyping] = useState(true);
    const [showCursor, setShowCursor] = useState(true);

    const terminalLines = [
      '> Initializing Vishwa.dev...',
      '> Loading skills...',
      '',
      '✔ HTML',
      '✔ CSS',
      '✔ JavaScript',
      '✔ React JS',
      '✔ Node JS',
      '✔ MongoDB',
      '✔ RESTful APIs',
      '✔ C',
      '✔ C++',
      '✔ Git',
      '✔ Github',
      '✔ Figma',
      '> Status: Ready to Build 🚀'
    ];

    useEffect(() => {
      const cursorInterval = setInterval(() => {
        setShowCursor(prev => !prev);
      }, 500);

      return () => clearInterval(cursorInterval);
    }, []);

    useEffect(() => {
      if (currentLine < terminalLines.length) {
        const timer = setTimeout(() => {
          setDisplayedText(prev => [...prev, terminalLines[currentLine]]);
          setCurrentLine(prev => prev + 1);
        }, currentLine === 0 ? 500 : currentLine < 3 ? 800 : 150);

        return () => clearTimeout(timer);
      } else {
        const resetTimer = setTimeout(() => {
          setDisplayedText([]);
          setCurrentLine(0);
        }, 3000);

        return () => clearTimeout(resetTimer);
      }
    }, [currentLine]);

    return (
      <motion.div
        className="terminal-card"
        initial={{ opacity: 0, x: 50 }}
        animate={{ 
          opacity: 1, 
          x: 0,
          y: [0, -10, 0]
        }}
        transition={{ 
          opacity: { duration: 0.8, delay: 0.3 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 0.2 }
        }}
        whileHover={{ scale: 1.02 }}
      >
        <div className="terminal-header">
          <div className="terminal-circles">
            <div className="circle red"></div>
            <div className="circle yellow"></div>
            <div className="circle green"></div>
          </div>
          <div className="terminal-title">Terminal</div>
        </div>
        <div className="terminal-content">
          {displayedText.map((line, index) => (
            <div key={index} className="terminal-line">
              {line.startsWith('>') ? (
                <span className="terminal-command">{line}</span>
              ) : line.startsWith('✔') ? (
                <span className="terminal-skill">{line}</span>
              ) : line === '' ? (
                <br />
              ) : (
                <span className="terminal-status">{line}</span>
              )}
            </div>
          ))}
          {isTyping && (
            <span className={`terminal-cursor ${showCursor ? 'visible' : 'hidden'}`}>
              ▊
            </span>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="about"
      className="about-section"
      style={{ backgroundColor: theme.secondBg }}
    >
      <div className="about-container">
        <h2 className="section-title" style={{ color: theme.accent }}>
          About Me
        </h2>

        <div className="about-content" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <TerminalCard />
          
          <div className="about-text" style={{ color: theme.text }}>
            <p className="about-paragraph" style={{ color: theme.textSecondary }}>
              I am a passionate full-stack developer with a strong foundation in 
              modern web technologies. With hands-on experience in building responsive 
              websites and interactive web applications, I combine technical expertise 
              with creative design thinking.
            </p>

            <p className="about-paragraph" style={{ color: theme.textSecondary }}>
              My journey in web development started with HTML and CSS, and has evolved 
              to include JavaScript, React, Node.js, and database management with MongoDB. 
              I'm committed to writing clean, maintainable code and creating user-centered 
              experiences.
            </p>

            <p className="about-paragraph" style={{ color: theme.textSecondary }}>
              Beyond coding, I enjoy designing user interfaces in Figma and contributing 
              to open-source projects. I'm always eager to learn new technologies and 
              take on challenging projects that push my boundaries.
            </p>
          </div>
        </div>
        
        <div className="about-highlights">
          <div
            className="highlight-item"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.accent,
              color: theme.text,
            }}
          >
            <span className="highlight-number" style={{ color: theme.accent }}>
              20+
            </span>
            <p>Projects Completed</p>
          </div>
          <div
            className="highlight-item"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.accent,
              color: theme.text,
            }}
          >
            <span className="highlight-number" style={{ color: theme.accent }}>
              12+
            </span>
            <p>Skills Mastered</p>
          </div>
          <div
            className="highlight-item"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.accent,
              color: theme.text,
            }}
          >
            <span className="highlight-number" style={{ color: theme.accent }}>
              100%
            </span>
            <p>Dedication</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;