import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Professional Hiker',
      avatar: '👩‍💼',
      content: 'TrekPlan completely transformed how I plan my adventures. The AI recommendations are spot-on and saved me hours of research.',
      rating: 5,
      trek: 'Everest Base Camp'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Adventure Guide',
      avatar: '🧔‍♂️',
      content: 'As a guide, I recommend TrekPlan to all my clients. The safety features and real-time updates are game-changers for group treks.',
      rating: 5,
      trek: 'Inca Trail, Peru'
    },
    {
      name: 'Emily Thompson',
      role: 'Nature Photographer',
      avatar: '👩‍🎨',
      content: 'The offline maps and photography spots feature helped me capture breathtaking shots in remote locations. Absolutely invaluable!',
      rating: 5,
      trek: 'Norwegian Fjords'
    },
    {
      name: 'David Kim',
      role: 'Beginner Trekker',
      avatar: '👨‍💻',
      content: 'Being new to trekking, I was nervous. TrekPlan matched me with perfect beginner-friendly routes and an amazing community.',
      rating: 5,
      trek: 'Appalachian Trail Section'
    },
    {
      name: 'Lisa Wang',
      role: 'Solo Traveler',
      avatar: '👩‍🦰',
      content: 'The safety features gave me confidence to trek solo. Emergency alerts and community check-ins are brilliant features.',
      rating: 5,
      trek: 'Annapurna Circuit'
    },
    {
      name: 'Alex Johnson',
      role: 'Mountain Rescue',
      avatar: '👨‍🚒',
      content: 'From a safety perspective, TrekPlan sets the standard. Their real-time weather and location sharing have prevented many emergencies.',
      rating: 5,
      trek: 'Various Alpine Routes'
    }
  ];

  return (
    <section id="testimonials" className="section-padding bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Loved by{' '}
            <span className="text-gradient">Adventurers Worldwide</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Join thousands of trekkers who have transformed their outdoor experiences with TrekPlan
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card group"
            >
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">⭐</span>
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.role}
                  </div>
                  <div className="text-xs text-primary-600 dark:text-primary-400 mt-1">
                    {testimonial.trek}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall Rating */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 bg-white dark:bg-gray-800 rounded-2xl px-8 py-6 shadow-lg">
            <div className="text-4xl">4.9/5</div>
            <div className="text-left">
              <div className="flex text-yellow-400 text-xl">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">
                Based on 2,500+ reviews
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;