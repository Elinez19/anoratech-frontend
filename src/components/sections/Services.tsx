'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, Zap, Shield, Database, Cloud } from 'lucide-react';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { SERVICES_DATA } from '@/lib/constants';

const Services: React.FC = () => {
  const icons = {
    Code: <Code size={24} />,
    Smartphone: <Smartphone size={24} />,
    Database: <Database size={24} />,
    Cloud: <Cloud size={24} />,
    Zap: <Zap size={24} />,
    Shield: <Shield size={24} />
  };

  return (
    <section id="services" className="py-20 bg-midnight-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-midnight-900 mb-6">
            Our Services
          </h2>
          <p className="text-lg md:text-xl text-midnight-600 max-w-3xl mx-auto">
            We offer comprehensive software development services to help your business thrive in the digital age.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="feature-card bg-white group hover:shadow-elevated transition-all duration-300"
            >
              <div className="w-12 h-12 bg-mint-100 rounded-xl flex items-center justify-center mb-4 text-mint-600">
                {icons[service.icon as keyof typeof icons]}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-midnight-900">
                {service.title}
              </h3>
              <p className="text-midnight-600 mb-4">
                {service.description}
              </p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-midnight-600">
                    <div className="w-1.5 h-1.5 bg-mint-500 rounded-full mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/services">
                <Button variant="outline" size="sm" className="w-full">
                  Learn More
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/services">
            <Button variant="default" size="lg">
              View All Services
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 