'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CULTURE_DATA } from '@/lib/constants';

const Culture: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Our Culture
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-midnight-600 max-w-2xl mx-auto"
          >
            We believe in fostering a culture that promotes innovation, collaboration, and excellence
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CULTURE_DATA.map((culture, index) => (
            <motion.div
              key={culture.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center p-6 rounded-xl bg-midnight-50 hover:bg-mint-50 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-3 text-midnight-800">
                {culture.title}
              </h3>
              <p className="text-midnight-600">
                {culture.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Culture; 