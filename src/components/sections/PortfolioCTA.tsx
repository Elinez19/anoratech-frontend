'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

const PortfolioCTA: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-mint-500 to-mint-700">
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
            <Link 
              href="/contact" 
              className="bg-white text-black px-[16px] py-2 rounded-lg shadow-2xl"
            >
              Start Your Project
            </Link>
            <Link href="/portfolio" className="bg-white text-black px-[12px] py-2 rounded-lg shadow-2xl">
              View More Projects
            </Link>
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