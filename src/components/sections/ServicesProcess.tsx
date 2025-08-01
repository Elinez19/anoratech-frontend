'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const ServicesProcess: React.FC = () => {
  const processSteps = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We analyze your requirements, target audience, and business goals to create a comprehensive project plan.'
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Our designers create wireframes and prototypes to visualize the user experience and interface design.'
    },
    {
      step: '03',
      title: 'Development',
      description: 'Our developers build your application using modern technologies and best practices for optimal performance.'
    },
    {
      step: '04',
      title: 'Testing & Quality Assurance',
      description: 'We thoroughly test your application across different devices and browsers to ensure flawless functionality.'
    },
    {
      step: '05',
      title: 'Deployment & Launch',
      description: 'We deploy your application to production and provide launch support to ensure smooth go-live.'
    },
    {
      step: '06',
      title: 'Maintenance & Support',
      description: 'We provide ongoing maintenance, updates, and support to keep your application running smoothly.'
    }
  ];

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
            Our Development Process
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-midnight-600 max-w-2xl mx-auto"
          >
            We follow a proven development methodology to ensure your project is delivered on time and exceeds expectations
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative p-6 bg-midnight-50 rounded-xl hover:bg-mint-50 transition-colors"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-mint-500 rounded-full flex items-center justify-center">
                    <CheckCircle size={24} className="text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-mint-600 mb-1">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-midnight-800 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-midnight-600 text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesProcess; 