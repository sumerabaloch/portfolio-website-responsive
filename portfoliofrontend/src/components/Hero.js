import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';
import '../styles/Hero.css';

const Hero = () => {
  const { isDarkMode } = useContext(ThemeContext);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="home" className={`hero ${isDarkMode ? 'dark' : 'light'}`}>
      <motion.div 
        className="hero-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-content" variants={itemVariants}>
          <h3 className="hero-greeting">Hi, I'm</h3>
          <h1 className="hero-name">Sumera Baloch </h1>
          <h2 className="hero-title">Full-Stack Web Developer</h2>
          <p className="hero-description">
            Passionate about creating elegant solutions to complex problems. 
            Specialized in building scalable web applications using modern technologies.
          </p>
          
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Me
            </button>
          </div>

          <div className="hero-social">
            <a href="https://github.com/sumerabaloch" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/sumaira-baloch-2073b1346/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="balochsumera28@gmail.com" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </motion.div>

        <motion.div className="hero-image" variants={itemVariants}>
          <div className="image-placeholder">
            <div className="code-animation">
              <span>{'{'}</span>
              <span className="code-line">const developer = {'{'}</span>
              <span className="code-line indent">name: "sumera",</span>
              <span className="code-line indent">skills: ["React", "Node", "MongoDB"]</span>
              <span className="code-line">{'}'}</span>
              <span>{'}'}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
