import React from 'react';
import './resume.css';
import { experienceData, educationData, professionalSkills } from "../assets/assest";
import cvFile from "../assets/resume.pdf";
import { motion } from 'framer-motion';

const Resume = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
      className='resume_minu page-section'
    >
      <div className='resume_sub'>
        {/* Circle + Title */}
        <div className="circle-title-wrapper mb-4">
          <div className="my_element"></div>
          <h1 className="resume-title">RESUME</h1>
        </div>

        {/* Experience Section */}
        <div className="section-header">
          <h2>Experience</h2>
          <a href={cvFile} download="Minu_M_Das_CV.pdf">
            <button className="btn btn-primary btn-lg">Download CV</button>
          </a>
        </div>

        <div className="experience-container">
          {experienceData.map((experience, index) => (
            <div key={index} className="experience-card">
              <div className="experience-left">
                <h3 className="timeline">{experience.timeline}</h3>
                <h4 className="position">
                  Job Position: <span>{experience.position}</span>
                </h4>
                <p className="company">
                  Company Name: <span>{experience.company}</span>
                </p>
              </div>
              <div className="experience-right">
                <p>{experience.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <h2 className="section-heading">Education</h2>
        <div className="education-container">
          {educationData.map((education, index) => (
            <div key={index} className="education-card">
              <div className="education-left">
                <h3 className="timeline">{education.timeline}</h3>
                <h4 className="degree">
                  Degree: <span>{education.degree}</span>
                </h4>
                <p className="institution">
                  Institution: <span>{education.institution}</span>
                </p>
              </div>
              <div className="education-right">
                <p>{education.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Skills */}
        <h2 className="section-heading">Professional Skills</h2>
        <div className="skills-container categorized-skills">
          {professionalSkills.map((group, index) => (
            <div key={index} className="skills-group">
              <h3 className="skills-category-title">{group.category}</h3>
              <div className="skills-pill-grid">
                {group.skills.map((skill, idx) => (
                  <span key={idx} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Resume;
