import React from 'react';
import { useTheme } from '../context/ThemeContext';
import '../styles/Skills.css';

const Skills = () => {
  const { theme } = useTheme();

  const skillsData = {
    frontend: [
      { name: 'HTML', proficiency: 95 },
      { name: 'CSS', proficiency: 90 },
      { name: 'JavaScript', proficiency: 88 },
      { name: 'React JS', proficiency: 85 },
    ],
    backend: [
      { name: 'Node JS', proficiency: 82 },
      { name: 'MongoDB', proficiency: 80 },
      { name: 'RESTful APIs', proficiency: 85 },
    ],
    languages: [
      { name: 'JavaScript', proficiency: 88 },
      { name: 'C', proficiency: 75 },
      { name: 'C++', proficiency: 78 },
    ],
    tools: [
      { name: 'Git', proficiency: 90 },
      { name: 'GitHub', proficiency: 92 },
      { name: 'Figma', proficiency: 85 },
    ],
  };

  const SkillCard = ({ skill, proficiency }) => (
    <div
      className="skill-card"
      style={{
        backgroundColor: theme.secondBg,
        boxShadow: `0 5px 20px ${theme.shadow}`,
      }}
    >
      <h4 style={{ color: theme.text }}>{skill}</h4>
      <div className="proficiency-bar">
        <div
          className="proficiency-fill"
          style={{
            width: `${proficiency}%`,
            backgroundColor: theme.accent,
          }}
        ></div>
      </div>
      <span className="proficiency-text" style={{ color: theme.textSecondary }}>
        {proficiency}%
      </span>
    </div>
  );

  return (
    <section
      id="skills"
      className="skills-section"
      style={{ backgroundColor: theme.bg }}
    >
      <div className="skills-container">
        <h2 className="section-title" style={{ color: theme.accent }}>
          Skills & Expertise
        </h2>

        <div className="skills-categories">
          {/* Frontend Skills */}
          <div className="skill-category">
            <h3 style={{ color: theme.accent }}>Frontend Development</h3>
            <div className="skills-grid">
              {skillsData.frontend.map((skill, idx) => (
                <SkillCard
                  key={idx}
                  skill={skill.name}
                  proficiency={skill.proficiency}
                />
              ))}
            </div>
          </div>

          {/* Backend Skills */}
          <div className="skill-category">
            <h3 style={{ color: theme.accent }}>Backend Development</h3>
            <div className="skills-grid">
              {skillsData.backend.map((skill, idx) => (
                <SkillCard
                  key={idx}
                  skill={skill.name}
                  proficiency={skill.proficiency}
                />
              ))}
            </div>
          </div>

          {/* Programming Languages */}
          <div className="skill-category">
            <h3 style={{ color: theme.accent }}>Programming Languages</h3>
            <div className="skills-grid">
              {skillsData.languages.map((skill, idx) => (
                <SkillCard
                  key={idx}
                  skill={skill.name}
                  proficiency={skill.proficiency}
                />
              ))}
            </div>
          </div>

          {/* Tools & Others */}
          <div className="skill-category">
            <h3 style={{ color: theme.accent }}>Tools & Others</h3>
            <div className="skills-grid">
              {skillsData.tools.map((skill, idx) => (
                <SkillCard
                  key={idx}
                  skill={skill.name}
                  proficiency={skill.proficiency}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;