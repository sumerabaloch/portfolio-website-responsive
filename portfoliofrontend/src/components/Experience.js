import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import '../styles/Experience.css';

const Experience = () => {
  const { isDarkMode } = useContext(ThemeContext);

  const experiences = [
    {
      id: 1,
      title: 'Full-Stack Developer Intern',
      company: 'DEveloper hub.',
      location: 'Remote',
      period: 'Jan 2025 - Present',
      description: [
        'Developed and maintained responsive web applications using React.js and Node.js',
        'Collaborated with cross-functional teams to implement new features and optimize performance',
        'Built RESTful APIs and integrated third-party services',
        'Participated in code reviews and implemented best practices'
      ],
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Git']
    },
   /* {
      id: 2,
      title: 'Frontend Developer Intern',
      company: 'Digital Agency.',
      location: 'remote',
      period: 'Jun 2025',
      description: [
        'Created responsive and interactive user interfaces for client projects',
        'Implemented modern UI/UX designs using React and Tailwind CSS',
        'Optimized application performance and improved loading times by 40%',
        'Worked closely with designers to ensure pixel-perfect implementations'
      ],
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'REST APIs']
    },*/
    /*{
      id: 3,
      title: 'Web Development Trainee',
      company: 'StartUp Hub',
      location: 'remote',
      period: 'Jan 2025',
      description: [
        'Completed intensive training program in full-stack web development',
        'Built multiple projects using MERN stack (MongoDB, Express, React, Node.js)',
        'Learned version control with Git and collaborative development workflows',
        'Developed strong problem-solving skills through hands-on projects'
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js']
    }*/
  ];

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
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1
    }
  };

  return (
    <section id="experience" className={`experience ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="experience-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Work Experience
        </motion.h2>

        <motion.div 
          className="timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id} 
              className="timeline-item"
              variants={itemVariants}
            >
              <div className="timeline-icon">
                <FaBriefcase />
              </div>
              
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="timeline-title">{exp.title}</h3>
                  <span className="timeline-period">{exp.period}</span>
                </div>
                
                <div className="timeline-company">
                  <strong>{exp.company}</strong> • {exp.location}
                </div>
                
                <ul className="timeline-description">
                  {exp.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                
                <div className="timeline-tech">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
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

export default Experience;
