import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { 
  FaReact, FaNodeJs, FaPython, FaGitAlt, FaDocker, 
  FaHtml5, FaCss3Alt, FaJs, FaDatabase 
} from 'react-icons/fa';
import { 
  SiMongodb, SiExpress, SiPostgresql, SiRedis, 
  SiTypescript, SiTailwindcss, SiPostman, SiVisualstudiocode 
} from 'react-icons/si';
import '../styles/Skills.css';

const Skills = () => {
  const { isDarkMode } = useContext(ThemeContext);

  const skills = {
    frontend: [
      { name: 'React.js', icon: <FaReact />, level: 90 },
      { name: 'JavaScript', icon: <FaJs />, level: 95 },
      { name: 'TypeScript', icon: <SiTypescript />, level: 85 },
      { name: 'HTML5', icon: <FaHtml5 />, level: 95 },
      { name: 'CSS3', icon: <FaCss3Alt />, level: 90 },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 85 }
    ],
    backend: [
      { name: 'Node.js', icon: <FaNodeJs />, level: 90 },
      { name: 'Express.js', icon: <SiExpress />, level: 85 },
      { name: 'Python', icon: <FaPython />, level: 80 },
      { name: 'MongoDB', icon: <SiMongodb />, level: 85 },
      { name: 'PostgreSQL', icon: <SiPostgresql />, level: 80 },
      { name: 'Redis', icon: <SiRedis />, level: 75 }
    ],
    tools: [
      { name: 'Git', icon: <FaGitAlt />, level: 90 },
      { name: 'Docker', icon: <FaDocker />, level: 75 },
      { name: 'VS Code', icon: <SiVisualstudiocode />, level: 95 },
      { name: 'Postman', icon: <SiPostman />, level: 85 }
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section id="skills" className={`skills ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="skills-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Skills & Technologies
        </motion.h2>

        <div className="skills-categories">
          {/* Frontend Skills */}
          <motion.div 
            className="skill-category"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="category-title">Frontend Development</h3>
            <div className="skills-grid">
              {skills.frontend.map((skill, index) => (
                <motion.div key={index} className="skill-card" variants={itemVariants}>
                  <div className="skill-icon">{skill.icon}</div>
                  <h4>{skill.name}</h4>
                  <div className="skill-bar">
                    <motion.div 
                      className="skill-progress"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Backend Skills */}
          <motion.div 
            className="skill-category"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="category-title">Backend Development</h3>
            <div className="skills-grid">
              {skills.backend.map((skill, index) => (
                <motion.div key={index} className="skill-card" variants={itemVariants}>
                  <div className="skill-icon">{skill.icon}</div>
                  <h4>{skill.name}</h4>
                  <div className="skill-bar">
                    <motion.div 
                      className="skill-progress"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Tools & Technologies */}
          <motion.div 
            className="skill-category"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="category-title">Tools & Technologies</h3>
            <div className="skills-grid">
              {skills.tools.map((skill, index) => (
                <motion.div key={index} className="skill-card" variants={itemVariants}>
                  <div className="skill-icon">{skill.icon}</div>
                  <h4>{skill.name}</h4>
                  <div className="skill-bar">
                    <motion.div 
                      className="skill-progress"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
