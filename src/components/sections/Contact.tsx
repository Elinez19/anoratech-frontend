'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import { CONTACT_DATA } from '@/lib/constants';

const Contact: React.FC = () => {
  const icons = {
    Mail: <Mail size={24} />,
    Phone: <Phone size={24} />,
    MapPin: <MapPin size={24} />,
    Clock: <Clock size={24} />
  };

  return (
    <section id="contact" className="py-20 bg-midnight-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-midnight-900 mb-6">
            Get In Touch
          </h2>
          <p className="text-lg md:text-xl text-midnight-600 max-w-3xl mx-auto">
            Ready to start your project? Let&apos;s discuss how we can help bring your ideas to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card"
          >
            <h3 className="text-2xl font-bold text-midnight-900 mb-6">Send us a message</h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-midnight-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-midnight-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-midnight-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-midnight-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-midnight-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-midnight-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-midnight-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-midnight-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  placeholder="+234 (555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-midnight-700 mb-2">
                  Project Type
                </label>
                <select className="w-full px-4 py-3 border border-midnight-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500">
                  <option>Select a project type</option>
                  <option>Web Development</option>
                  <option>Mobile App Development</option>
                  <option>Custom Software</option>
                  <option>Digital Transformation</option>
                  <option>Consulting</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-midnight-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-midnight-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>

              <Button variant="default" size="lg" className="w-full group">
                <Send size={20} className="mr-2 group-hover:translate-x-1 transition-transform" />
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-midnight-900 mb-6">Contact Information</h3>
              <p className="text-midnight-600 mb-8">
                Ready to transform your business with cutting-edge technology? 
                Get in touch with us today for a free consultation.
              </p>
            </div>

            <div className="space-y-6">
              {CONTACT_DATA.info.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-4 rounded-lg hover:bg-white transition-colors group"
                >
                  <div className="w-12 h-12 bg-mint-100 rounded-xl flex items-center justify-center text-mint-600 group-hover:bg-mint-500 group-hover:text-white transition-colors">
                    {icons[info.icon as keyof typeof icons]}
                  </div>
                  <div>
                    <h4 className="font-semibold text-midnight-900">{info.title}</h4>
                    <p className="text-midnight-600">{info.content}</p>
                    <p className="text-sm text-midnight-500">{info.description}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="card">
              <h4 className="font-semibold text-midnight-900 mb-3">Business Hours</h4>
              <div className="space-y-2 text-midnight-600">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 