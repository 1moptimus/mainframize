import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Youtube, Twitter, Github, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer section bg-tertiary">
      <div className="container">
        <div className="footer-grid">
          
          {/* Brand Col */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <Terminal size={24} className="text-accent" />
              <span className="logo-text">Mainframize</span>
            </Link>
            <p className="footer-desc text-secondary mt-4">
              Making COBOL and enterprise mainframe development accessible for the modern developer.
            </p>
            <div className="social-links mt-6">
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <Youtube size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Links Col 1 */}
          <div className="footer-col">
            <h4 className="footer-title">Learn</h4>
            <ul className="footer-links">
              <li><Link to="/courses">Beginner COBOL</Link></li>
              <li><Link to="/courses">JCL Basics</Link></li>
              <li><Link to="/courses">DB2 Integration</Link></li>
              <li><Link to="/blog">Tutorials</Link></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div className="footer-col">
            <h4 className="footer-title">Company</h4>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="#">Privacy Policy</Link></li>
              <li><Link to="#">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Connect Col */}
          <div className="footer-col">
            <h4 className="footer-title">Stay Updated</h4>
            <p className="text-sm text-secondary mb-4">
              Get the latest mainframe tutorials straight to your inbox.
            </p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="footer-input"
                required
              />
              <button type="submit" className="btn btn-primary btn-sm mt-2 w-full">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="footer-bottom mt-12 pt-8 border-t">
          <p className="text-secondary text-sm text-center">
            &copy; {currentYear} Mainframize. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
