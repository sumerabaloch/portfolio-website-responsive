import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';
import '../styles/Certifications.css';

const Certifications = () => {
  const { isDarkMode } = useContext(ThemeContext);

  const certifications = [
    {
      id: 1,
      title: 'Full-Stack Web Development',
      issuer: 'Udemy',
      date: 'January 2026',
      credentialId: 'ABC123XYZ',
      link: 'https://udemy-certificate.s3.amazonaws.com/image/UC-97c42ae8-a697-4172-9a3a-885c63b68b31.jpg',
      description: 'Comprehensive certification covering HTML, CSS, JavaScript, React, Node.js, and MongoDB'
    },
    {
      id: 2,
      title: 'Google Prompting Essentials',
      issuer: 'coursea',
      date: 'October 2025',
      credentialId: 'UC-123456789',
      link: 'https///coursera.org/verify/specialization',
      description: 'Advanced React course including Hooks, Context API, Redux, and Next.js'
    },
  /*  {
      id: 3,
      title: 'Node.js, Express, MongoDB',
      issuer: 'Coursera',
      date: 'August 2023',
      credentialId: 'COURSERA123',
      link: 'https://coursera.org',
      description: 'Backend development with Node.js, Express.js, and MongoDB database'
    },
    {
      id: 4,
      title: 'JavaScript Algorithms and Data Structures',
      issuer: 'freeCodeCamp',
      date: 'June 2023',
      credentialId: 'FCC-456789',
      link: 'https://freecodecamp.org',
      description: 'In-depth study of algorithms, data structures, and problem-solving techniques'
    },
    {
      id: 5,
      title: 'Responsive Web Design',
      issuer: 'freeCodeCamp',
      date: 'March 2023',
      credentialId: 'FCC-789012',
      link: 'https://freecodecamp.org',
      description: 'Modern responsive web design principles using HTML, CSS, and Flexbox/Grid'
    },
    {
      id: 6,
      title: 'Git & GitHub Masterclass',
      issuer: 'Udemy',
      date: 'January 2023',
      credentialId: 'UC-987654321',
      link: 'https://udemy.com',
      description: 'Version control, collaboration, branching strategies, and GitHub workflows'
    }*/
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1
    }
  };

  return (
    <section id="certifications" className={`certifications ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="certifications-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Certifications
        </motion.h2>

        <motion.div 
          className="certifications-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {certifications.map((cert) => (
            <motion.div 
              key={cert.id} 
              className="certification-card"
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}
            >
              <div className="cert-icon">
                <FaCertificate />
              </div>
              
              <div className="cert-content">
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-date">{cert.date}</p>
                <p className="cert-description">{cert.description}</p>
                <p className="cert-id">ID: {cert.credentialId}</p>
                
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="cert-link"
                >
                  View Certificate <FaExternalLinkAlt />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
