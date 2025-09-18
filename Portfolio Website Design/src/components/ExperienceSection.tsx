import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ResumeModal } from './ResumeModal';

export function ExperienceSection() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const experiences = [
    {
      role: 'Data Analytics Intern',
      company: 'Brainwave Matrix Solutions',
      duration: '15/07/2025 – 16/08/2025',
      location: 'Remote',
      description: 'Focused on data preprocessing, cleaning, and visualization to extract meaningful insights from complex datasets.',
      achievements: [
        'Worked on data preprocessing, cleaning, and visualization using Python (Pandas, Matplotlib)',
        'Conducted exploratory data analysis (EDA) to extract insights from structured datasets',
        'Prepared reports highlighting key business trends and patterns'
      ],
      skills: ['Python', 'Pandas', 'Matplotlib', 'Data Analysis', 'EDA'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      role: 'Web Design & Development Intern',
      company: 'Technohacks Solutions Pvt. Ltd.',
      duration: '01/02/2025 – 28/02/2025',
      location: 'Remote',
      description: 'Developed responsive web applications with focus on user experience and performance optimization.',
      achievements: [
        'Designed and developed responsive web pages using HTML, CSS, and JavaScript',
        'Implemented UI/UX enhancements for existing websites to improve usability and performance',
        'Improved website loading speed and mobile responsiveness through optimized design'
      ],
      skills: ['HTML', 'CSS', 'JavaScript', 'UI/UX', 'Responsive Design'],
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
            Hands-on experience in data analytics and web development through industry internships
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col md:space-x-8`}
              >
                {/* Timeline Node */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1/2 top-1/2 z-10">
                  <motion.div
                    className={`w-4 h-4 rounded-full bg-gradient-to-r ${exp.color} shadow-lg`}
                    whileHover={{ scale: 1.5 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className={`absolute inset-0 w-4 h-4 rounded-full bg-gradient-to-r ${exp.color} animate-ping opacity-30`} />
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 group">
                      {/* Header */}
                      <div className="mb-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-800 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                              {exp.role}
                            </h3>
                            <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                              {exp.company}
                            </p>
                          </div>
                          <Briefcase className={`h-6 w-6 text-transparent bg-gradient-to-r ${exp.color} bg-clip-text`} />
                        </div>
                        
                        <div className="flex flex-wrap gap-2 text-sm text-gray-600 dark:text-gray-300 mb-3">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {exp.duration}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {exp.location}
                          </div>
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          {exp.description}
                        </p>
                      </div>

                      {/* Achievements */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                          <ChevronRight className="h-4 w-4 mr-1" />
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, achievementIndex) => (
                            <motion.li
                              key={achievementIndex}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.5, delay: achievementIndex * 0.1 }}
                              viewport={{ once: true }}
                              className="flex items-start text-sm text-gray-600 dark:text-gray-300"
                            >
                              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${exp.color} mt-2 mr-3 flex-shrink-0`} />
                              {achievement}
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      {/* Skills */}
                      <div>
                        <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                          Technologies Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill, skillIndex) => (
                            <motion.div
                              key={skill}
                              initial={{ opacity: 0, scale: 0 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                              viewport={{ once: true }}
                              whileHover={{ scale: 1.1 }}
                            >
                              <Badge variant="secondary" className={`bg-gradient-to-r ${exp.color} text-white shadow-md hover:shadow-lg transition-all duration-300`}>
                                {skill}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Hover Effect Overlay */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${exp.color} opacity-0 group-hover:opacity-5 rounded-lg transition-opacity duration-300`}
                      />
                    </Card>
                  </motion.div>
                </div>

                {/* Spacer for larger screens */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Card className="inline-block p-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-md border border-white/20 shadow-xl">
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              Interested in my work experience?
            </p>
            <motion.button
              onClick={() => setIsResumeModalOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
            >
              View Full Resume
            </motion.button>
          </Card>
        </motion.div>
      </div>

      {/* Resume Modal */}
      <ResumeModal 
        isOpen={isResumeModalOpen} 
        onClose={() => setIsResumeModalOpen(false)} 
      />
    </section>
  );
}