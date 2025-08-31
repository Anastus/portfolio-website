import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiCode, FiDatabase, FiSmartphone, FiServer, 
  FiTool, FiCloud, FiShield, FiZap 
} from 'react-icons/fi';
import '../styles/Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: FiCode,
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'JavaScript (ES6+)', level: 95 },
        { name: 'HTML5 & CSS3', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'Next.js', level: 80 },
        { name: 'Vue.js', level: 75 }
      ]
    },
    {
      title: 'Backend Development',
      icon: FiServer,
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'Express.js', level: 85 },
        { name: 'Django', level: 75 },
        { name: 'RESTful APIs', level: 90 },
        { name: 'GraphQL', level: 70 }
      ]
    },
    {
      title: 'Database & Cloud',
      icon: FiDatabase,
      skills: [
        { name: 'MongoDB', level: 85 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'Redis', level: 75 },
        { name: 'AWS', level: 70 },
        { name: 'Docker', level: 75 },
        { name: 'Firebase', level: 80 }
      ]
    },
    {
      title: 'Mobile Development',
      icon: FiSmartphone,
      skills: [
        { name: 'React Native', level: 80 },
        { name: 'Flutter', level: 70 },
        { name: 'Mobile UI/UX', level: 75 },
        { name: 'App Store Deployment', level: 70 }
      ]
    },
    {
      title: 'Design & Tools',
      icon: FiTool,
      skills: [
        { name: 'Figma', level: 80 },
        { name: 'Adobe XD', level: 75 },
        { name: 'Git & GitHub', level: 90 },
        { name: 'Webpack', level: 75 },
        { name: 'Jest Testing', level: 80 },
        { name: 'CI/CD', level: 70 }
      ]
    },
    {
      title: 'Other Skills',
      icon: FiZap,
      skills: [
        { name: 'Agile/Scrum', level: 85 },
        { name: 'Problem Solving', level: 90 },
        { name: 'Team Leadership', level: 80 },
        { name: 'Technical Writing', level: 75 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">Technologies I work with</p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="skill-category"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="category-header">
                <div className="category-icon">
                  {(() => {
                    switch(category.title) {
                      case 'Frontend Development':
                        return <FiCode />;
                      case 'Backend Development':
                        return <FiServer />;
                      case 'Database & Cloud':
                        return <FiDatabase />;
                      case 'Mobile Development':
                        return <FiSmartphone />;
                      case 'Design & Tools':
                        return <FiTool />;
                      case 'Other Skills':
                        return <FiZap />;
                      default:
                        return <FiCode />;
                    }
                  })()}
                </div>
                <h3>{category.title}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ 
                      delay: categoryIndex * 0.1 + skillIndex * 0.05, 
                      duration: 0.5 
                    }}
                    viewport={{ once: true }}
                  >
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ 
                          delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.05, 
                          duration: 1 
                        }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-summary"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>Why Choose Me?</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <FiZap className="summary-icon" />
              <h4>Fast Development</h4>
              <p>Quick turnaround times without compromising quality</p>
            </div>
            <div className="summary-item">
              <FiShield className="summary-icon" />
              <h4>Secure Code</h4>
              <p>Best practices for security and data protection</p>
            </div>
            <div className="summary-item">
              <FiCloud className="summary-icon" />
              <h4>Scalable Solutions</h4>
              <p>Architecture that grows with your business needs</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
