import React from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMapPin, FiCalendar, FiMail } from 'react-icons/fi';
import '../styles/About.css';

const About = () => {
  const personalInfo = [
    { icon: FiUser, label: 'Name', value: 'Your Name' },
    { icon: FiMapPin, label: 'Location', value: 'Your City, Country' },
    { icon: FiCalendar, label: 'Birthday', value: 'January 1, 1990' },
    { icon: FiMail, label: 'Email', value: 'your.email@example.com' }
  ];

  const skills = [
    { name: 'Frontend Development', percentage: 90 },
    { name: 'Backend Development', percentage: 85 },
    { name: 'Database Design', percentage: 80 },
    { name: 'UI/UX Design', percentage: 75 }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know me better</p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3>Who I Am</h3>
            <p>
              I'm a passionate Full Stack Developer with a strong foundation in modern web technologies.
              I love creating digital experiences that are not only functional but also delightful to use.
            </p>
            <p>
              With several years of experience in the industry, I've worked on various projects ranging
              from small business websites to complex enterprise applications. I'm always eager to learn
              new technologies and best practices to deliver the best possible solutions.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source
              projects, or sharing knowledge with the developer community.
            </p>

            <div className="personal-info">
              <h4>Personal Information</h4>
              <div className="info-grid">
                {personalInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    className="info-item"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <info.icon className="info-icon" />
                    <div>
                      <span className="info-label">{info.label}:</span>
                      <span className="info-value">{info.value}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-skills"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3>My Skills</h3>
            <div className="skills-list">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="skill-item"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar">
                    <motion.div
                      className="skill-progress"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                      viewport={{ once: true }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="about-cta">
              <motion.button
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('/resume.pdf', '_blank')}
              >
                Download Resume
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
