import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import '../styles/About.css';

const About = () => {
  const { isDarkMode } = useContext(ThemeContext);

  return (
    <section id="about" className={`about ${isDarkMode ? 'dark' : 'light'}`}>
      <motion.div 
        className="about-container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate Full-Stack Web Developer with a strong foundation in both 
              frontend and backend technologies. I love turning complex problems into simple, 
              beautiful, and intuitive designs.
            </p>
            <p>
              With experience in building responsive web applications from scratch, I focus on 
              creating seamless user experiences while maintaining clean, efficient code. 
              I'm constantly learning new technologies and best practices to stay ahead in 
              the ever-evolving web development landscape.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to 
              open-source projects, or sharing knowledge with the developer community.
            </p>
            
            <div className="about-highlights">
              <div className="highlight-item">
                <h3>1+</h3>
                <p>Years Experience</p>
              </div>
              <div className="highlight-item">
                <h3>15+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="highlight-item">
                <h3>4+</h3>
                <p>Certifications</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
