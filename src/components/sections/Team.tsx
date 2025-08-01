'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Twitter } from 'lucide-react';
import { TEAM_DATA } from '@/lib/constants';

const Team: React.FC = () => {
  return (
    <section className="py-20 bg-midnight-50">
      <div className="container">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Meet Our Team
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-midnight-600 max-w-2xl mx-auto"
          >
            Our talented team of experts is passionate about delivering exceptional software solutions
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_DATA.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-card p-6 hover:shadow-elevated transition-shadow"
            >
              <div className="text-center mb-4">
                <div className="w-20 h-20 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-mint-700">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-mint-600 font-medium">{member.role}</p>
              </div>
              
              <p className="text-midnight-600 text-sm mb-4">{member.bio}</p>
              
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-midnight-700 mb-2">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-mint-50 text-mint-700 text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-center space-x-3">
                <a
                  href={`mailto:${member.email}`}
                  className="p-2 text-midnight-400 hover:text-mint-600 transition-colors"
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>
                <a
                  href={member.linkedin}
                  className="p-2 text-midnight-400 hover:text-mint-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={member.github}
                  className="p-2 text-midnight-400 hover:text-mint-600 transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                </a>
                <a
                  href={member.twitter}
                  className="p-2 text-midnight-400 hover:text-mint-600 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team; 