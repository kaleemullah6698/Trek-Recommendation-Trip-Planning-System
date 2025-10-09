import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Transforming{' '}
              <span className="text-gradient">Trekking Experiences</span>{' '}
              Worldwide
            </h2>
            
            <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              <p>
                TrekPlan was born from a simple observation: planning the perfect trek 
                shouldn't be complicated. We combine cutting-edge technology with deep 
                outdoor expertise to create seamless adventure planning experiences.
              </p>
              
              <p>
                Our platform bridges the gap between aspiring adventurers and the world's 
                most breathtaking trails. Whether you're a seasoned mountaineer or taking 
                your first steps into the wilderness, we're here to guide your journey.
              </p>
              
              <p>
                We believe that everyone deserves access to safe, well-planned outdoor 
                adventures that respect both nature and local communities.
              </p>
            </div>

            {/* Key Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              {[
                { icon: '🎯', text: 'Precision route planning' },
                { icon: '🛡️', text: 'Safety-first approach' },
                { icon: '🌿', text: 'Eco-conscious values' },
                { icon: '🤝', text: 'Community powered' }
              ].map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50"
                >
                  <span className="text-2xl">{point.icon}</span>
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {point.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Card */}
            <div className="card relative z-10">
              <div className="aspect-video bg-gradient-to-br from-primary-500 to-accent-400 rounded-xl mb-6 flex items-center justify-center">
                <span className="text-6xl">🏔️</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600 dark:text-gray-300">
                To make extraordinary outdoor adventures accessible, safe, and 
                environmentally responsible for everyone, everywhere.
              </p>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-accent-500 rounded-2xl flex items-center justify-center shadow-lg"
            >
              <span className="text-2xl">🌟</span>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -left-6 w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg"
            >
              <span className="text-xl">🚶‍♂️</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: '2018', label: 'Founded' },
            { number: '15+', label: 'Countries' },
            { number: '98%', label: 'Success Rate' },
            { number: '5M+', label: 'Routes Planned' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;