import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Component Imports
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  // Dark Mode State Management
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Scroll State for Header Shadow
  const [isScrolled, setIsScrolled] = useState(false);

  // Theme Toggle Function
  const toggleTheme = () => {
    setDarkMode(prevMode => {
      const newMode = !prevMode;
      localStorage.setItem('theme', newMode ? 'dark' : 'light');
      return newMode;
    });
  };

  // Apply Dark Mode Class to Body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
      document.documentElement.setAttribute('data-bs-theme', 'dark');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
      document.documentElement.setAttribute('data-bs-theme', 'light');
    }
  }, [darkMode]);

  // Scroll Event Listener
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`app-container ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* Header Component */}
      <div className={`header-wrapper ${isScrolled ? 'scrolled' : ''}`}>
        <Header darkMode={darkMode} toggleTheme={toggleTheme} />
      </div>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section hero-section-compact py-5">
  <div className="container">
    <div className="row align-items-center min-vh-50 hero-content-tight">
              <div className="col-lg-6">
                <motion.h1 
                  className="display-7 fw-bold mb-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  Discover the beauty of nature with{' '}
                  <span className="gradient-text">Ease</span>
                </motion.h1>
                <motion.p 
                  className="lead mb-3"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Effortless trip planning, safety insights, and a community that shares your love for the outdoors.
Start your journey today
                </motion.p>
                <motion.div 
                  className="d-flex gap-3 flex-wrap"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <button className="btn btn-primary btn-lg">
                    Start Planning
                  </button>
                  <button className="btn btn-outline-primary btn-lg">
                    Learn More
                  </button>
                </motion.div>
              </div>
              <div className="col-lg-6">
                <motion.div 
                  className="hero-image-container rounded-3 overflow-hidden"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  style={{
                    height: '400px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                  }}
                >
                  <img 
                    src="https://abexpeditions.com/wp-content/uploads/2023/04/salkantay-trek-4-days.jpg" 
                    alt="Salkantay Trek Adventure through majestic mountains"
                    className="img-fluid w-100 h-100"
                    style={{
                      objectFit: 'cover'
                    }}
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section py-5 bg-light">
          <div className="container">
            <div className="row text-center mb-5">
              <div className="col-12">
                <h2 className="display-5 fw-bold mb-3">Why Choose Trek System?</h2>
                <p className="lead text-muted">Everything you need for your next adventure</p>
              </div>
            </div>
            <div className="row g-4">
              {/* Add feature cards here */}
            </div>
          </div>
        </section>
      </main>

      {/* Footer Component */}
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;