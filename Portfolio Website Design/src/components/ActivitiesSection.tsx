import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Code, Users, Lightbulb, Target, Zap, BookOpen, Heart } from 'lucide-react';
import { Card } from './ui/card';

export function ActivitiesSection() {
  const activities = [
    {
      title: 'Multiple Software Development Projects',
      description: 'Completed multiple software development projects across domains including AI/ML, Web Development, and Data Analytics',
      icon: Code,
      color: 'from-blue-500 to-indigo-500',
      achievements: ['5+ Personal Projects', 'Full-Stack Applications', 'AI/ML Implementations'],
      category: 'Development'
    },
    {
      title: 'Continuous Learning & Skill Development',
      description: 'Engaged in continuous learning through hands-on coding challenges and online courses',
      icon: BookOpen,
      color: 'from-green-500 to-teal-500',
      achievements: ['5+ Certifications', 'Technical Skill Building', 'Industry Knowledge'],
      category: 'Learning'
    },
    {
      title: 'Problem-Solving & Innovation',
      description: 'Demonstrated problem-solving abilities through innovative project solutions and technical implementations',
      icon: Lightbulb,
      color: 'from-yellow-500 to-orange-500',
      achievements: ['Gesture Control Systems', 'Data Analytics Solutions', 'Web Applications'],
      category: 'Innovation'
    },
    {
      title: 'Technical Research & Development',
      description: 'Conducted research in emerging technologies including AI, ML, and modern web development frameworks',
      icon: Target,
      color: 'from-purple-500 to-pink-500',
      achievements: ['AI/ML Research', 'Technology Exploration', 'Best Practices'],
      category: 'Research'
    },
    {
      title: 'Professional Internship Experience',
      description: 'Gained practical industry experience through internships in data analytics and web development',
      icon: Trophy,
      color: 'from-red-500 to-rose-500',
      achievements: ['2 Internships', 'Professional Experience', 'Industry Exposure'],
      category: 'Experience'
    },
    {
      title: 'Open Source Contribution Mindset',
      description: 'Committed to contributing to the open source community and collaborative development practices',
      icon: Heart,
      color: 'from-cyan-500 to-blue-500',
      achievements: ['GitHub Portfolio', 'Code Sharing', 'Community Engagement'],
      category: 'Community'
    }
  ];

  const stats = [
    { icon: Code, value: '10+', label: 'Projects Completed', color: 'from-blue-500 to-indigo-500' },
    { icon: Users, value: '2', label: 'Internships', color: 'from-green-500 to-teal-500' },
    { icon: Zap, value: '15+', label: 'Technologies', color: 'from-yellow-500 to-orange-500' },
    { icon: Trophy, value: '5+', label: 'Certifications', color: 'from-purple-500 to-pink-500' }
  ];

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-white to-purple-50 dark:from-gray-900 dark:via-rose-900 dark:to-purple-900" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Activities & Achievements
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-purple-500 mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
            Comprehensive involvement in software development, learning initiatives, and professional growth activities
          </p>
        </motion.div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              <Card className="h-full p-6 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${activity.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Category Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 text-xs rounded-full bg-gradient-to-r ${activity.color} text-white font-medium`}>
                    {activity.category}
                  </span>
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className={`inline-flex p-3 rounded-full bg-gradient-to-r ${activity.color} mb-4 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <activity.icon className="h-6 w-6 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 leading-tight">
                    {activity.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                    {activity.description}
                  </p>

                  {/* Achievements */}
                  <div className="space-y-2">
                    {activity.achievements.map((achievement, achieveIndex) => (
                      <motion.div
                        key={achievement}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 + achieveIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center text-sm text-gray-600 dark:text-gray-300"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${activity.color} mr-2`} />
                        {achievement}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Hover Effect */}
                <motion.div
                  className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${activity.color} w-0 group-hover:w-full transition-all duration-300`}
                />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">
            Achievement Overview
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0, rotate: 180 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className="p-6 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
                  
                  <div className="relative z-10 text-center">
                    <motion.div
                      className={`inline-flex p-3 rounded-full bg-gradient-to-r ${stat.color} mb-3`}
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                    >
                      <stat.icon className="h-5 w-5 text-white" />
                    </motion.div>
                    
                    <motion.div
                      className="text-2xl font-bold text-gray-800 dark:text-white mb-1"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                      viewport={{ once: true }}
                    >
                      {stat.value}
                    </motion.div>
                    
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {stat.label}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Card className="p-8 bg-gradient-to-r from-rose-500/10 to-purple-500/10 border border-rose-200/30 dark:border-rose-700/30 backdrop-blur-md">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              Ready to Collaborate?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              I'm always excited to work on new projects and contribute to innovative solutions. 
              Let's connect and build something amazing together!
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <div className="px-8 py-3 bg-gradient-to-r from-rose-500 to-purple-500 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                Let's Connect
              </div>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}