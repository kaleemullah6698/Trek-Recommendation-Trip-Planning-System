import React, { useState } from 'react';
import { motion } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';

const Header = ({ darkMode, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'About', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Browse', href: '#pricing' },
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed-top shadow-sm ${darkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-light'}`}
      style={{
        backdropFilter: 'blur(10px)',
        backgroundColor: darkMode ? 'rgba(33, 37, 41, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        borderBottom: `1px solid ${darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`
      }}
    >
      <nav className="navbar navbar-expand-lg py-2">
        <div className="container-fluid px-4 px-lg-5">
          {/* Logo */}
          <motion.a 
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="navbar-brand d-flex align-items-center"
          >
            <div 
              className="rounded-3 d-flex align-items-center justify-content-center me-2"
              style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
              }}
            >
              <span className="text-white fw-bold fs-5">T</span>
            </div>
            <span 
              className="fs-4 fw-bold"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              TrekPlan
            </span>
          </motion.a>

          {/* Right Side Actions & Toggle */}
          <div className="d-flex align-items-center order-lg-3">
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className={`btn btn-${darkMode ? 'dark' : 'light'} rounded-3 me-2 border-0 shadow-sm`}
              aria-label="Toggle theme"
              style={{
                width: '45px',
                height: '45px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <span style={{ fontSize: '1.25rem' }}>
                {darkMode ? '☀️' : '🌙'}
              </span>
            </motion.button>

            {/* CTA Button - Desktop */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary d-none d-lg-inline-flex rounded-3 px-4 py-2 fw-semibold shadow-sm me-2"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                transition: 'all 0.3s ease'
              }}
            >
              Login
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              className={`navbar-toggler border-0 shadow-sm d-lg-none`}
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={isMenuOpen}
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className={`collapse navbar-collapse order-lg-2 ${isMenuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              {navItems.map((item) => (
                <li className="nav-item" key={item.name}>
                  <motion.a
                    href={item.href}
                    whileHover={{ y: -2 }}
                    className={`nav-link px-3 py-2 fw-semibold fs-6 ${darkMode ? 'text-light' : 'text-dark'}`}
                    onClick={() => setIsMenuOpen(false)}
                    style={{
                      transition: 'all 0.3s ease',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#667eea';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = darkMode ? '#f8f9fa' : '#212529';
                    }}
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>

            {/* CTA Button - Mobile */}
            <div className="d-lg-none mt-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-primary w-100 rounded-3 py-3 fw-semibold shadow-sm"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none'
                }}
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started Free
              </motion.button>
            </div>
          </div>
        </div>
      </nav>
    </motion.header>
  );
};

export default Header;