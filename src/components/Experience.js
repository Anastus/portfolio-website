import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin, FiExternalLink } from 'react-icons/fi';
import '../styles/Experience.css';

const Experience = () => {
  const workExperience = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      company: 'Tech Solutions Inc.',
      location: 'San Francisco, CA',
      period: '2022 - Present',
      description: 'Leading development of enterprise web applications using React, Node.js, and cloud technologies. Mentoring junior developers and implementing best practices.',
      technologies: ['React', 'Node.js', 'AWS', 'Docker', 'MongoDB'],
      achievements: [
        'Reduced application load time by 40% through optimization',
        'Led a team of 5 developers on a major project',
        'Implemented CI/CD pipeline reducing deployment time by 60%'
      ]
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'Digital Innovations',
      location: 'New York, NY',
      period: '2020 - 2022',
      description: 'Developed and maintained multiple web applications. Collaborated with design and product teams to deliver high-quality user experiences.',
      technologies: ['React', 'Python', 'PostgreSQL', 'Redis', 'Django'],
      achievements: [
        'Built 3 major features that increased user engagement by 25%',
        'Improved code quality by implementing automated testing',
        'Reduced bug reports by 30% through better error handling'
      ]
    },
    {
      id: 3,
      title: 'Frontend Developer',
      company: 'Web Studio',
      location: 'Los Angeles, CA',
      period: '2018 - 2020',
      description: 'Created responsive and interactive user interfaces. Worked closely with designers to implement pixel-perfect designs.',
      technologies: ['JavaScript', 'React', 'CSS3', 'HTML5', 'Webpack'],
      achievements: [
        'Developed 10+ client websites with 100% client satisfaction',
        'Optimized website performance achieving 95+ Lighthouse scores',
        'Implemented accessibility features improving WCAG compliance'
      ]
    }
  ];

  const education = [
    {
      id: 1,
      degree: 'Master of Science in Computer Science',
      school: 'Stanford University',
      location: 'Stanford, CA',
      period: '2016 - 2018',
      description: 'Specialized in Software Engineering and Web Technologies. Graduated with honors.',
      gpa: '3.9/4.0'
    },
    {
      id: 2,
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of California, Berkeley',
      location: 'Berkeley, CA',
      period: '2012 - 2016',
      description: 'Major in Computer Science with minor in Mathematics. Dean\'s List recipient.',
      gpa: '3.8/4.0'
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle">My professional journey</p>
        </motion.div>

        <div className="experience-content">
          <motion.div
            className="work-experience"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="section-subtitle">
              <FiBriefcase className="section-icon" />
              Work Experience
            </h3>

            <div className="timeline">
              {workExperience.map((job, index) => (
                <motion.div
                  key={job.id}
                  className="timeline-item"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="job-header">
                      <h4 className="job-title">{job.title}</h4>
                      <div className="job-meta">
                        <span className="company">{job.company}</span>
                        <span className="location">
                          <FiMapPin />
                          {job.location}
                        </span>
                        <span className="period">
                          <FiCalendar />
                          {job.period}
                        </span>
                      </div>
                    </div>

                    <p className="job-description">{job.description}</p>

                    <div className="job-technologies">
                      {job.technologies.map((tech) => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                    </div>

                    <div className="job-achievements">
                      <h5>Key Achievements:</h5>
                      <ul>
                        {job.achievements.map((achievement, idx) => (
                          <li key={idx}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="education"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="section-subtitle">
              <FiBriefcase className="section-icon" />
              Education
            </h3>

            <div className="education-list">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  className="education-item"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className="education-header">
                    <h4 className="degree">{edu.degree}</h4>
                    <span className="gpa">GPA: {edu.gpa}</span>
                  </div>
                  
                  <div className="education-meta">
                    <span className="school">{edu.school}</span>
                    <span className="location">
                      <FiMapPin />
                      {edu.location}
                    </span>
                    <span className="period">
                      <FiCalendar />
                      {edu.period}
                    </span>
                  </div>

                  <p className="education-description">{edu.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="experience-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p>Want to see my complete resume?</p>
          <motion.button
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open('/resume.pdf', '_blank')}
          >
            <FiExternalLink />
            Download Resume
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
