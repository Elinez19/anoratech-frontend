'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { CTA_DATA } from '@/lib/constants';

const PortfolioCTA: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-mint-500 to-mint-700">
      <div className="container">
        <div className="text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg mb-8 max-w-2xl mx-auto opacity-90"
          >
            Let&apos;s discuss your project and create something amazing together. Get a free consultation and project quote today.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          >
            <a 
              href="/contact" 
              className="btn btn-white text-base px-8 py-3.5 shadow-lg"
            >
              Start Your Project
              <ArrowRight size={18} className="ml-2" />
            </a>
            <a 
              href="/portfolio" 
              className="btn btn-outline-white text-base"
            >
              View More Projects
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <div className="flex items-center space-x-2">
              <Phone size={20} className="text-mint-200" />
              <span className="text-mint-100">+234 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={20} className="text-mint-200" />
              <span className="text-mint-100">hello@anoratech.com</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioCTA; 