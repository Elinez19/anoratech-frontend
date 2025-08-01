'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, Globe, Zap, Shield, Users } from 'lucide-react';
import { FEATURES_DATA } from '@/lib/constants';

const Features: React.FC = () => {
  const icons = {
    Code: <Code size={24} />,
    Smartphone: <Smartphone size={24} />,
    Globe: <Globe size={24} />,
    Zap: <Zap size={24} />,
    Shield: <Shield size={24} />,
    Users: <Users size={24} />
  };

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-midnight-900 mb-6">
            Why Choose AnoraTech?
          </h2>
          <p className="text-lg md:text-xl text-midnight-600 max-w-3xl mx-auto">
            We combine technical expertise with creative innovation to deliver solutions that exceed expectations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES_DATA.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="feature-card bg-white"
            >
              <div className="w-12 h-12 bg-mint-100 rounded-xl flex items-center justify-center mb-4 text-mint-600">
                {icons[feature.icon as keyof typeof icons]}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-midnight-900">
                {feature.title}
              </h3>
              <p className="text-midnight-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features; 