import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaFilter, FaExternalLinkAlt } from 'react-icons/fa';
import ProjectCard from '../components/ProjectCard';
import { projectsData } from '../data/projectsData';
import '../styles/AllProjects.css';

const AllProjects = () => {
  const [filter, setFilter] = React.useState('all');
  
  // Get unique technologies for filter
  const allTechnologies = [...new Set(projectsData.flatMap(project => project.techStack))];
  
  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(project => project.techStack.includes(filter));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="all-projects-page">
      <div className="container">
        <div className="header-with-back">
          <Link to="/" className="back-button-top">
            <FaArrowLeft className="back-icon" />
            Back to Home
          </Link>
        </div>
        
        <motion.div
          className="page-header"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="page-title"
            variants={itemVariants}
          >
            All Projects
          </motion.h1>
          
          <motion.p 
            className="page-description"
            variants={itemVariants}
          >
            Explore my complete portfolio of projects, showcasing various technologies and solutions.
          </motion.p>
        </motion.div>

        <motion.div
          className="filter-section"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <div className="filter-container">
            <FaFilter className="filter-icon" />
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Technologies</option>
              <option value="React">React JS</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="HTML">HTML</option>
              <option value="CSS">CSS</option>
              <option value="JavaScript">JavaScript</option>
              <option value="Node.js">Node.js</option>
            </select>
          </div>
          
          <div className="project-count">
            Showing {filteredProjects.length} of {projectsData.length} projects
          </div>
        </motion.div>

        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              transition={{ delay: index * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div 
            className="no-projects"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <p>No projects found with the selected filter.</p>
          </motion.div>
        )}
        
        <motion.div 
          className="figma-section"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        >
          <a 
            href="https://www.figma.com/files/team/1620350103193972223/recents-and-sharing?fuid=1620350101565123822" 
            target="_blank" 
            rel="noopener noreferrer"
            className="figma-button"
          >
            <FaExternalLinkAlt className="figma-icon" />
            View My Figma Projects
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default AllProjects;
