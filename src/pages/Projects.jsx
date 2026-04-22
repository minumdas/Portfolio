import React from 'react';
import './Projects.css';
import { ProjectData } from '../assets/assest';
import { motion } from 'framer-motion';

const Projects = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
      className="projects-page"
    >
      {/* Circle + Title */}
      <div className="circle-title-wrapper">
        <div className="circle"></div>
        <h1 className="projects-title">PROJECTS</h1>
      </div>
        <div className="section-header1">
              <h2>Projects</h2>
              
            </div>
      {/* Projects Container */}
      <div className="projects-container">
        {ProjectData.map((project, index) => (
          <div key={index} className="project-card">
            {/* Left Column */}
            <div className="project-left">
              <h3 className="project-name">{project.name}</h3>
              <h4 className="project-role">
                Role: <span>{project.role}</span>
              </h4>
              <p className="project-designation">
                Designation: <span>{project.designation}</span>
              </p>
            </div>

            {/* Right Column */}
            <div className="project-right">
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Projects;
