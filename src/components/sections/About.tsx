'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { Users, Award, Globe, Clock } from 'lucide-react';
import Link from 'next/link';
import { STATS_DATA } from '@/lib/constants';

const About: React.FC = () => {
  const icons = {
    Users: <Users size={24} />,
    Award: <Award size={24} />,
    Globe: <Globe size={24} />,
    Clock: <Clock size={24} />
  };

  return (
    <section className="py-20 bg-midnight-50">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-midnight-900 mb-6">
              About AnoraTech
            </h2>
            <p className="text-lg text-midnight-600 mb-6">
              We are a leading software development agency based in Nigeria, specializing in 
              creating innovative digital solutions for businesses across Abuja, Ado Ekiti, 
              and beyond.
            </p>
            
            <p className="text-midnight-600 mb-8">
              Our mission is to empower businesses with cutting-edge technology solutions 
              that drive growth, enhance efficiency, and create meaningful digital experiences. 
              With our expert team of developers, designers, and strategists, we transform 
              ideas into powerful digital realities.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {STATS_DATA.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-mint-100 rounded-xl flex items-center justify-center mx-auto mb-3 text-mint-600">
                    {icons[stat.icon as keyof typeof icons]}
                  </div>
                  <div className="text-2xl font-bold text-midnight-900">{stat.value}</div>
                  <div className="text-sm text-midnight-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <Link href="/about">
              <Button variant="default" size="lg">
                Learn More About Us
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-elevated p-8 border border-midnight-100">
              <div className="aspect-square bg-gradient-to-br from-mint-100 to-midnight-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-mint-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users size={32} className="text-white" />
                  </div>
                  <p className="text-midnight-600 font-medium">Our Team</p>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-mint-500 text-white p-4 rounded-xl shadow-card">
              <div className="text-center">
                <div className="text-2xl font-bold">100%</div>
                <div className="text-xs">Client Satisfaction</div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-midnight-900 text-white p-4 rounded-xl shadow-card">
              <div className="text-center">
                <div className="text-2xl font-bold">5+</div>
                <div className="text-xs">Years Experience</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About; 