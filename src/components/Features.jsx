import React from 'react';
import { motion } from 'framer-motion';

const Features = () => {
  const features = [
    {
      icon: '🧠',
      title: 'AI-Powered Recommendations',
      description: 'Our intelligent algorithm analyzes your preferences, fitness level, and experience to suggest perfect trekking routes tailored just for you.',
      benefits: ['Personalized matching', 'Skill assessment', 'Weather considerations']
    },
    {
      icon: '🗺️',
      title: 'Interactive 3D Maps',
      description: 'Explore routes with stunning 3D topographic maps, elevation profiles, and real-time trail conditions for better planning.',
      benefits: ['Elevation analysis', 'Trail difficulty', 'Points of interest']
    },
    {
      icon: '👥',
      title: 'Community Driven',
      description: 'Connect with fellow trekkers, share experiences, and join group adventures with our vibrant community platform.',
      benefits: ['Group planning', 'Experience sharing', 'Local guides']
    },
    {
      icon: '📱',
      title: 'Offline Navigation',
      description: 'Download maps and routes for offline use, ensuring you stay on track even in the most remote locations.',
      benefits: ['No signal required', 'Battery efficient', 'Real-time tracking']
    },
    {
      icon: '⚡',
      title: 'Real-time Updates',
      description: 'Get live weather updates, trail conditions, and emergency alerts to ensure your safety throughout the journey.',
      benefits: ['Weather alerts', 'Trail closures', 'Safety notifications']
    },
    {
      icon: '🌱',
      title: 'Eco-Friendly Focus',
      description: 'We promote sustainable trekking practices and partner with local communities to preserve natural environments.',
      benefits: ['Leave no trace', 'Local support', 'Conservation efforts']
    }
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
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="features" className="section-padding bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Powerful Features for{' '}
            <span className="text-gradient">Modern Adventurers</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Everything you need to plan, execute, and cherish your trekking adventures with confidence and ease.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="card group cursor-pointer"
            >
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {feature.description}
              </p>
              
              <ul className="space-y-2">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <span className="w-2 h-2 bg-accent-500 rounded-full mr-3"></span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          <div className="text-center p-8">
            <div className="text-6xl mb-4">🚀</div>
            <h4 className="text-2xl font-bold mb-4">Lightning Fast</h4>
            <p className="text-gray-600 dark:text-gray-300">
              Instant recommendations and seamless navigation experience
            </p>
          </div>
          
          <div className="text-center p-8">
            <div className="text-6xl mb-4">🔒</div>
            <h4 className="text-2xl font-bold mb-4">Secure & Private</h4>
            <p className="text-gray-600 dark:text-gray-300">
              Your data is encrypted and never shared without permission
            </p>
          </div>
          
          <div className="text-center p-8">
            <div className="text-6xl mb-4">🌍</div>
            <h4 className="text-2xl font-bold mb-4">Global Coverage</h4>
            <p className="text-gray-600 dark:text-gray-300">
              Treks and routes from every corner of the world
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;