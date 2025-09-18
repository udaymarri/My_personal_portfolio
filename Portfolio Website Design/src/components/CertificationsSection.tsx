import React from 'react';
import { motion } from 'motion/react';
import { Award, ExternalLink, Calendar, Building } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

export function CertificationsSection() {
  const certifications = [
    {
      title: 'Python for Data Science with Assignments',
      provider: 'Udemy',
      date: '2024',
      logo: '🐍',
      skills: ['Python', 'Data Science', 'Pandas', 'NumPy'],
      color: 'from-blue-500 to-indigo-500',
      description: 'Comprehensive course covering Python fundamentals and data science applications'
    },
    {
      title: 'Create a Snake with Python (Pygame)',
      provider: 'Udemy',
      date: '2024',
      logo: '🎮',
      skills: ['Python', 'Pygame', 'Game Development'],
      color: 'from-green-500 to-teal-500',
      description: 'Hands-on game development using Python and Pygame library'
    },
    {
      title: 'Android App with Python',
      provider: 'Great Learning',
      date: '2024',
      logo: '📱',
      skills: ['Python', 'Android', 'Mobile Development'],
      color: 'from-purple-500 to-pink-500',
      description: 'Building mobile applications using Python frameworks'
    },
    {
      title: 'Python Projects',
      provider: 'Great Learning',
      date: '2024',
      logo: '🚀',
      skills: ['Python', 'Projects', 'Implementation'],
      color: 'from-orange-500 to-red-500',
      description: 'Practical implementation of various Python projects and applications'
    },
    {
      title: 'Tata GenAI Powered Data Analytics Job Simulation',
      provider: 'Forage',
      date: '2024',
      logo: '🤖',
      skills: ['AI', 'Data Analytics', 'Machine Learning', 'Business Intelligence'],
      color: 'from-cyan-500 to-blue-500',
      description: 'Simulated professional experience in AI-powered data analytics at Tata'
    }
  ];

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-orange-900" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-4">
            Certifications & Learning
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
            Continuous learning through industry-recognized certifications and specialized courses
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 50, rotateY: 45 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, rotateY: 5 }}
              className="group perspective-1000"
            >
              <Card className="h-full p-6 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                {/* Background Pattern */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Certificate Header */}
                <div className="relative z-10 text-center mb-4">
                  <motion.div
                    className="text-4xl mb-3"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  >
                    {cert.logo}
                  </motion.div>
                  
                  <div className={`inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r ${cert.color} text-white text-sm font-medium mb-3`}>
                    <Award className="h-3 w-3 mr-1" />
                    Certified
                  </div>
                </div>

                {/* Certificate Content */}
                <div className="relative z-10 space-y-4">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white leading-tight">
                    {cert.title}
                  </h3>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center">
                      <Building className="h-4 w-4 mr-1" />
                      {cert.provider}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {cert.date}
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {cert.description}
                  </p>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: index * 0.1 + skillIndex * 0.05 }}
                        viewport={{ once: true }}
                      >
                        <Badge 
                          variant="secondary" 
                          className="text-xs bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 hover:scale-105 transition-transform duration-200"
                        >
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Hover Effects */}
                <motion.div
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className={`p-2 rounded-full bg-gradient-to-r ${cert.color} text-white cursor-pointer`}>
                    <ExternalLink className="h-4 w-4" />
                  </div>
                </motion.div>

                {/* Certificate Border Animation */}
                <motion.div
                  className={`absolute inset-0 rounded-lg border-2 border-transparent bg-gradient-to-r ${cert.color} opacity-0 group-hover:opacity-30`}
                  style={{
                    background: `linear-gradient(white, white) padding-box, linear-gradient(to right, var(--tw-gradient-stops)) border-box`,
                  }}
                  animate={{
                    background: [
                      'linear-gradient(0deg, transparent, transparent)',
                      'linear-gradient(360deg, transparent, transparent)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: '5+', label: 'Certifications', icon: '🏆' },
            { number: '3', label: 'Platforms', icon: '🌐' },
            { number: '2024', label: 'Year', icon: '📅' },
            { number: '10+', label: 'Skills Learned', icon: '💡' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Card className="p-6 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {stat.label}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}