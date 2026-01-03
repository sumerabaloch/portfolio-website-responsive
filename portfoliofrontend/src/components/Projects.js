import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import '../styles/Projects.css';

const Projects = () => {
  const { isDarkMode } = useContext(ThemeContext);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce application with payment integration, user authentication, and admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/sumerabaloch/E-commerce-web.git',
      demo: 'https://e-commerce-web-beta-lake.vercel.app/',
      image: 'project1'
    },
   /* {
      id: 2,
      title: 'Task Management App',
      description: 'Real-time collaborative task management tool with drag-and-drop functionality and team features.',
      technologies: ['React', 'Express', 'Socket.io', 'PostgreSQL'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: 'project2'
    },
    {
      id: 3,
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media metrics with data visualization and real-time updates.',
      technologies: ['React', 'Chart.js', 'Node.js', 'Redis'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: 'project3'
    },
    {
      id: 4,
      title: 'Blog Platform',
      description: 'Modern blogging platform with markdown support, SEO optimization, and content management system.',
      technologies: ['React', 'Next.js', 'MongoDB', 'AWS'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: 'project4'
    },
    {
      id: 5,
      title: 'Weather Application',
      description: 'Real-time weather forecast app with geolocation, interactive maps, and 7-day predictions.',
      technologies: ['React', 'OpenWeather API', 'Mapbox', 'CSS'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: 'project5'
    },
    {
      id: 6,
      title: 'Portfolio Generator',
      description: 'Dynamic portfolio generator that allows users to create and customize their portfolio websites.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      image: 'project6'
    }*/
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section id="projects" className={`projects ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="projects-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>

        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div 
              key={project.id} 
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`project-image ${project.image}`}>
                <div className="project-overlay">
                  <div className="project-links">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label="GitHub repository"
                    >
                      <FaGithub />
                    </a>
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label="Live demo"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
