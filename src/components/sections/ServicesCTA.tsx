'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Mail } from 'lucide-react';

const ServicesCTA: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-midnight-800 to-midnight-900">
      <div className="container">
        <div className="text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Ready to Transform Your Business?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg mb-8 max-w-2xl mx-auto opacity-90"
          >
            Let's discuss your project and create something amazing together. Get a free consultation and project quote today.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          >
            <a 
              href="/contact" 
              className="btn btn-primary text-base px-8 py-3.5 shadow-lg shadow-mint-500/20"
            >
              Start Your Project
              <ArrowRight size={18} className="ml-2" />
            </a>
            <a 
              href="/portfolio" 
              className="btn btn-outline text-base border-white text-white hover:bg-white hover:text-midnight-800"
            >
              View Our Work
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <div className="flex items-center space-x-2">
              <Phone size={20} className="text-mint-300" />
              <span className="text-mint-200">+234 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={20} className="text-mint-300" />
              <span className="text-mint-200">hello@anoratech.com</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesCTA; 