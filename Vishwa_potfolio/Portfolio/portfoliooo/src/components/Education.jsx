import React from 'react';
import { useTheme } from '../context/ThemeContext';
import '../styles/Education.css';

const Education = () => {
  const { theme } = useTheme();

  const educationData = [
    {
      degree: 'Bachelor of Technology in Computer Science',
      institution: 'Swaminarayan University',
      location: 'Kalol,',
      year: '2025 - 2029',
      details: 'First Year Student of Computer Enginnering at CodingGita',
    },
    {
      degree: 'Higher Secondry School Certificate',
      institution: 'N.V.Patel VidhyaMandir,Naroda',
      location: 'Naroda,Ahmedabad',
      year: '2025',
      details: 'Science Stream - PCM',
      gpa: '78%',
    },
    {
        degree: 'Secondary School',
        institution: 'M.M.Vasa School',
        location: 'Koba,Gandhinagar',
        year: '2023',
        gpa: '86%',
    }
  ];

  return (
    <section
      id="education"
      className="education-section"
      style={{ backgroundColor: theme.bg }}
    >
      <div className="education-container">
        <h2 className="section-title" style={{ color: theme.accent }}>
          Education
        </h2>

        <div className="education-timeline">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="education-card"
              style={{
                backgroundColor: theme.secondBg,
                borderLeftColor: theme.accent,
                boxShadow: `0 5px 20px ${theme.shadow}`,
              }}
            >
              <div className="education-header">
                <div
                  className="education-icon"
                  style={{ backgroundColor: theme.accent, color: theme.bg }}
                >
                  🎓
                </div>
                <div className="education-info">
                  <h3 className="degree" style={{ color: theme.accent }}>
                    {edu.degree}
                  </h3>
                  <p className="institution" style={{ color: theme.text }}>
                    {edu.institution}
                  </p>
                </div>
              </div>

              <div className="education-details" style={{ color: theme.textSecondary }}>
                <p className="detail-item">
                  📍 {edu.location}
                </p>
                <p className="detail-item">
                  📅 {edu.year}
                </p>
              </div>

              <p className="details" style={{ color: theme.textSecondary }}>
                {edu.details}
              </p>

              <div className="gpa" style={{ color: theme.accent }}>
                GPA: <strong>{edu.gpa}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;