'use client';

import React from 'react';
import { motion } from 'framer-motion';
import  Button from '@/components/ui/Button';
import { Users, Mail, Linkedin, Github, Twitter } from 'lucide-react';
import Link from 'next/link';
import { TEAM_DATA, CULTURE_DATA } from '@/lib/constants';

export default function TeamPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-midnight-50 to-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-midnight-900 mb-6">
              Meet Our <span className="bg-gradient-to-r from-mint-500 to-mint-700 bg-clip-text text-transparent">Team</span>
            </h1>
            <p className="text-lg md:text-xl text-midnight-600 mb-8">
              The talented individuals behind our success, dedicated to delivering exceptional results for our clients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM_DATA.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card group hover:shadow-elevated transition-all duration-300"
              >
                {/* Member Image */}
                <div className="aspect-square bg-gradient-to-br from-mint-100 to-midnight-100 rounded-xl mb-6 flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <Users size={64} className="text-mint-600 mb-4" />
                    <p className="text-midnight-600 font-medium">Team Member</p>
                  </div>
                </div>

                {/* Member Info */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-midnight-900 mb-1">
                      {member.name}
                    </h3>
                    <p className="text-mint-600 font-medium mb-3">
                      {member.role}
                    </p>
                    <p className="text-midnight-600 text-sm leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="text-sm font-semibold text-midnight-900 mb-2">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-mint-100 text-mint-700 rounded-full text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-3 pt-4">
                    <a
                      href={`mailto:${member.email}`}
                      className="p-2 rounded-lg bg-midnight-100 hover:bg-mint-100 transition-colors"
                      aria-label="Email"
                    >
                      <Mail size={16} className="text-midnight-600" />
                    </a>
                    <a
                      href={member.linkedin}
                      className="p-2 rounded-lg bg-midnight-100 hover:bg-mint-100 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={16} className="text-midnight-600" />
                    </a>
                    <a
                      href={member.github}
                      className="p-2 rounded-lg bg-midnight-100 hover:bg-mint-100 transition-colors"
                      aria-label="GitHub"
                    >
                      <Github size={16} className="text-midnight-600" />
                    </a>
                    <a
                      href={member.twitter}
                      className="p-2 rounded-lg bg-midnight-100 hover:bg-mint-100 transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter size={16} className="text-midnight-600" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 bg-midnight-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-midnight-900 mb-6">
              Our Culture
            </h2>
            <p className="text-lg text-midnight-600 max-w-3xl mx-auto">
              We foster a collaborative environment where innovation thrives and every team member&apos;s contribution is valued.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CULTURE_DATA.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-mint-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-mint-600">
                  <Users size={24} />
                </div>
                <h3 className="text-xl font-semibold text-midnight-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-midnight-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-midnight-900 text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Work with Our Team?
            </h2>
            <p className="text-lg text-midnight-200 mb-8">
              Let&apos;s discuss your project and see how our talented team can bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button variant="default" size="lg">
                  Start Your Project
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-midnight-900">
                  View Our Work
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
} 