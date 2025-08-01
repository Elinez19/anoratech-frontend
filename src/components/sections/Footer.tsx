'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';
import { FOOTER_DATA, COMPANY_INFO } from '@/lib/constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const icons = {
    Facebook: <Facebook size={20} />,
    Twitter: <Twitter size={20} />,
    Instagram: <Instagram size={20} />,
    Linkedin: <Linkedin size={20} />,
    Github: <Github size={20} />
  };

  return (
    <footer className="bg-midnight-900 text-white">
      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link href="/" className="inline-block mb-6">
                <span className="text-2xl font-bold bg-gradient-to-r from-mint-400 to-mint-600 bg-clip-text text-transparent">
                  {COMPANY_INFO.name}
                </span>
              </Link>
              <p className="text-midnight-300 mb-6 max-w-md">
                {COMPANY_INFO.description}
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-mint-400" />
                  <span className="text-midnight-300">{COMPANY_INFO.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-mint-400" />
                  <span className="text-midnight-300">{COMPANY_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-mint-400" />
                  <span className="text-midnight-300">{COMPANY_INFO.address}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {FOOTER_DATA.links.services.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-midnight-300 hover:text-mint-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              {FOOTER_DATA.links.company.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-midnight-300 hover:text-mint-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              {FOOTER_DATA.links.resources.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-midnight-300 hover:text-mint-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-2">
              {FOOTER_DATA.links.legal.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-midnight-300 hover:text-mint-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-midnight-800"
        >
          <div className="max-w-md">
            <h3 className="font-semibold text-lg mb-2">{FOOTER_DATA.newsletter.title}</h3>
            <p className="text-midnight-300 mb-4">
              {FOOTER_DATA.newsletter.description}
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={FOOTER_DATA.newsletter.placeholder}
                className="flex-1 px-4 py-2 bg-midnight-800 border border-midnight-700 rounded-lg text-white placeholder-midnight-400 focus:outline-none focus:ring-2 focus:ring-mint-500"
              />
              <button className="px-6 py-2 bg-mint-500 hover:bg-mint-600 text-white rounded-lg transition-colors">
                {FOOTER_DATA.newsletter.buttonText}
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-midnight-800">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-midnight-400 text-sm">
              © {currentYear} AnoraTech. All rights reserved.
            </div>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {FOOTER_DATA.socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-2 text-midnight-400 hover:text-mint-400 hover:bg-midnight-800 rounded-lg transition-colors"
                  aria-label={social.label}
                >
                  {icons[social.icon as keyof typeof icons]}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 