'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { BLOG_DATA } from '@/lib/constants';

const BlogNewsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setEmail('');
    
    // Reset after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-mint-500 to-mint-700">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Mail size={48} className="mx-auto mb-4 text-mint-200" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {BLOG_DATA.newsletter.title}
            </h2>
            <p className="text-lg opacity-90">
              {BLOG_DATA.newsletter.description}
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={BLOG_DATA.newsletter.placeholder}
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
              required
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-white text-mint-700 font-semibold rounded-lg hover:bg-mint-50 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Subscribing...' : BLOG_DATA.newsletter.buttonText}
            </button>
          </motion.form>

          {isSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-mint-100"
            >
              Thank you for subscribing! Check your email for confirmation.
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogNewsletter; 