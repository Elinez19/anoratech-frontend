'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BLOG_DATA } from '@/lib/constants';

const BlogHero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-midnight-50 to-white">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-3 px-4 py-1 rounded-full bg-mint-100 text-mint-700 font-medium text-sm"
          >
            Blog
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight"
          >
            {BLOG_DATA.hero.title}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-midnight-600 mb-8 max-w-3xl mx-auto"
          >
            {BLOG_DATA.hero.description}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default BlogHero; 