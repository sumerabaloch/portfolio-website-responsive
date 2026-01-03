import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart } from 'react-icons/fa';
import '../styles/Footer.css';

const Footer = () => {
  const { isDarkMode } = useContext(ThemeContext);
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`footer ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="footer-container">
        <div className="footer-content">
          {/* Footer Brand */}
          <div className="footer-brand">
            <h3>Sumera Baloch</h3>
            <p>Full-Stack Web Developer</p>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <button onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
                  About
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
                  Projects
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('experience').scrollIntoView({ behavior: 'smooth' })}>
                  Experience
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="footer-social">
            <h4>Connect With Me</h4>
            <div className="social-icons">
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
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>
            © {currentYear} Sumera baloch. Made with <FaHeart className="heart-icon" /> using React & Node.js
          </p>
          <button onClick={scrollToTop} className="back-to-top">
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
