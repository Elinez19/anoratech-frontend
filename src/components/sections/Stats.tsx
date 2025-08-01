'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, Globe, Clock } from 'lucide-react';
import { STATS_DATA } from '@/lib/constants';

const Stats: React.FC = () => {
  const icons = {
    Users: <Users size={24} />,
    Award: <Award size={24} />,
    Globe: <Globe size={24} />,
    Clock: <Clock size={24} />
  };

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-midnight-900 mb-4">
            Trusted by Businesses Across Nigeria
          </h2>
          <p className="text-lg text-midnight-600 max-w-2xl mx-auto">
            Our track record speaks for itself. We&apos;ve helped numerous businesses transform their digital presence.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS_DATA.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-mint-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-mint-600">
                {icons[stat.icon as keyof typeof icons]}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-midnight-900 mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-midnight-700 mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-midnight-600">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats; 