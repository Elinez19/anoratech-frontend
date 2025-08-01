'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { ExternalLink, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/lib/constants';

const Portfolio: React.FC = () => {

  return (
    <section id="portfolio" className="py-20 bg-midnight-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-midnight-900 mb-6">
            Our Latest Work
          </h2>
          <p className="text-lg md:text-xl text-midnight-600 max-w-3xl mx-auto">
            Explore our portfolio of successful projects and digital solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.slice(0, 3).map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group"
            >
              <div className="aspect-video bg-gradient-to-br from-mint-100 to-midnight-100 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-mint-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ExternalLink size={24} className="text-white" />
                  </div>
                  <p className="text-midnight-600 font-medium">View Project</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-mint-600 font-medium capitalize">{project.category} Development</span>
                  <div className="flex gap-2">
                    <a href={project.liveUrl} className="p-2 rounded-lg hover:bg-midnight-100 transition-colors">
                      <ExternalLink size={16} className="text-midnight-600" />
                    </a>
                    <a href={project.githubUrl} className="p-2 rounded-lg hover:bg-midnight-100 transition-colors">
                      <Github size={16} className="text-midnight-600" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-midnight-900">{project.title}</h3>
                <p className="text-midnight-600">{project.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="px-3 py-1 bg-mint-100 text-mint-700 rounded-full text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg">
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio; 