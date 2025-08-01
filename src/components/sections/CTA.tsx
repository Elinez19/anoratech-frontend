'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import Button from '@/components/ui/Button';
import { CTA_DATA } from '@/lib/constants';

const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-midnight-900 to-midnight-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-mint-400 filter blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/3 w-72 h-72 rounded-full bg-mint-300 filter blur-3xl"></div>
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              {CTA_DATA.title}
            </h2>
            <p className="text-lg md:text-xl text-midnight-200 mb-8 max-w-2xl mx-auto">
              {CTA_DATA.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            {CTA_DATA.buttons.map((button, index) => (
              <Button key={index} variant={button.variant as never} size="lg" className={button.variant === 'outline' ? 'border-white text-white hover:bg-white hover:text-midnight-900' : 'group'}>
                {button.text}
                {button.variant === 'default' && <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />}
              </Button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto"
          >
            {CTA_DATA.contactInfo.map((info, index) => (
              <div key={index} className="flex items-center justify-center gap-3 p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                {info.icon === 'Phone' ? <Phone size={20} className="text-mint-400" /> : <Mail size={20} className="text-mint-400" />}
                <div className="text-left">
                  <div className="text-white font-semibold">{info.label}</div>
                  <div className="text-midnight-200 text-sm">{info.value}</div>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 p-6 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-left">
                <div className="text-white font-semibold text-lg mb-1">
                  {CTA_DATA.offer.title}
                </div>
                <div className="text-midnight-200">
                  {CTA_DATA.offer.description}
                </div>
              </div>
              <Button variant="default" size="lg" className="whitespace-nowrap">
                {CTA_DATA.offer.cta}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA; 