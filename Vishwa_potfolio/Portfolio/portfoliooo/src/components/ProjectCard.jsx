import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-image-container">
        {project.image ? (
          <img 
            src={project.image} 
            alt={project.name}
            className="project-image"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className="project-placeholder" style={{ display: project.image ? 'none' : 'flex' }}>
          <FaCode size={40} />
        </div>
      </div>
      
      <div className="project-content">
        <h3 className="project-name">{project.name}</h3>
        
        <p className="project-description">{project.description}</p>
        
        <div className="project-tech-stack">
          {project.techStack.map((tech, index) => (
            <span key={index} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
        
        <div className="project-links">
          <a 
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link github-link"
          >
            <FaGithub className="link-icon" />
            GitHub
          </a>
          
          {project.liveDemo && (
            <a 
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link demo-link"
            >
              <FaExternalLinkAlt className="link-icon" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
