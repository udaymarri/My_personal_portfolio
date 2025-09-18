import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Eye, X, Code, Zap } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: 'Restaurant Website – Food Fusion',
      shortDescription: 'Responsive restaurant website with interactive features',
      fullDescription: 'Built a comprehensive restaurant website using HTML, CSS, and TailwindCSS with interactive UI sections and menu cards with reservations functionality. Features modern design principles and optimized user experience.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500',
      technologies: ['HTML5', 'CSS3', 'TailwindCSS', 'JavaScript'],
      category: 'Web Development',
      features: [
        'Responsive design across all devices',
        'Interactive menu cards',
        'Online reservation system',
        'Modern UI/UX design'
      ],
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 2,
      title: 'Gesture Controlled Mouse',
      shortDescription: 'Hand gesture-based mouse control system',
      fullDescription: 'Implemented a mouse control system using hand gestures with OpenCV. Developed a music player application controlled by hand gestures using Python & OpenCV, enabling hands-free interaction.',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500',
      technologies: ['Python', 'OpenCV', 'Computer Vision'],
      category: 'AI/ML',
      features: [
        'Real-time hand tracking',
        'Gesture recognition algorithms',
        'Mouse cursor control',
        'Music player integration'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 3,
      title: 'Social Media Sentiment Analysis',
      shortDescription: 'NLP-powered sentiment analysis tool',
      fullDescription: 'Performed sentiment analysis on social media posts using Python, NLP, and ML libraries. Analyzed emotional patterns and trends in social media data to provide insights into public opinion.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500',
      technologies: ['Python', 'NLP', 'Machine Learning', 'Pandas'],
      category: 'Data Science',
      features: [
        'Natural Language Processing',
        'Sentiment classification',
        'Data visualization',
        'Real-time analysis'
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 4,
      title: 'Sales Data Analysis',
      shortDescription: 'Comprehensive sales analytics dashboard',
      fullDescription: 'Processed and visualized sales datasets using Pandas, Matplotlib, and Seaborn. Created comprehensive dashboards and reports to identify sales trends and business insights.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500',
      technologies: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
      category: 'Data Analysis',
      features: [
        'Interactive dashboards',
        'Sales trend analysis',
        'Performance metrics',
        'Automated reporting'
      ],
      color: 'from-green-500 to-teal-500'
    },
    {
      id: 5,
      title: 'E-Learning Platform',
      shortDescription: 'Interactive learning management system',
      fullDescription: 'Designed an interactive e-learning platform with course modules and quizzes using HTML, CSS, JS, and MySQL. Features user authentication, progress tracking, and interactive assessments.',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=500',
      technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
      category: 'Web Development',
      features: [
        'User authentication system',
        'Course management',
        'Interactive quizzes',
        'Progress tracking'
      ],
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  const categories = ['All', 'Web Development', 'AI/ML', 'Data Science', 'Data Analysis'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-indigo-900 dark:to-cyan-900" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
            A showcase of innovative solutions spanning web development, AI/ML, and data analytics
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-white/70 dark:bg-gray-800/70 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project.id)}
              >
                <Card className="h-full overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-20 group-hover:opacity-40 transition-opacity duration-300`} />
                    
                    {/* Overlay Icons */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex gap-3">
                        <motion.div
                          className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Eye className="h-5 w-5 text-white" />
                        </motion.div>
                        <motion.div
                          className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Code className="h-5 w-5 text-white" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className={`bg-gradient-to-r ${project.color} text-white border-none`}>
                        {project.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-cyan-600 group-hover:bg-clip-text transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                      {project.shortDescription}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* CTA */}
                    <div className="flex items-center text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                      <span>Learn More</span>
                      <motion.div
                        className="ml-1"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </motion.div>
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                  />
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 50 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const project = projects.find(p => p.id === selectedProject);
                  if (!project) return null;

                  return (
                    <>
                      {/* Close Button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute top-4 right-4 z-10 bg-white/10 backdrop-blur-md border-white/20"
                        onClick={() => setSelectedProject(null)}
                      >
                        <X className="h-4 w-4" />
                      </Button>

                      {/* Project Image */}
                      <div className="relative h-64 md:h-80 overflow-hidden rounded-t-2xl">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-30`} />
                      </div>

                      {/* Content */}
                      <div className="p-8">
                        <div className="flex items-start justify-between mb-6">
                          <div>
                            <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                              {project.title}
                            </h3>
                            <Badge className={`bg-gradient-to-r ${project.color} text-white border-none`}>
                              {project.category}
                            </Badge>
                          </div>
                          <Zap className={`h-8 w-8 text-transparent bg-gradient-to-r ${project.color} bg-clip-text`} />
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                          {project.fullDescription}
                        </p>

                        {/* Features */}
                        <div className="mb-6">
                          <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                            Key Features
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {project.features.map((feature, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                className="flex items-center text-gray-600 dark:text-gray-300"
                              >
                                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color} mr-3`} />
                                {feature}
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Technologies */}
                        <div className="mb-8">
                          <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                            Technologies Used
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, index) => (
                              <motion.span
                                key={tech}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className={`px-3 py-1 bg-gradient-to-r ${project.color} text-white rounded-full text-sm font-medium shadow-md`}
                              >
                                {tech}
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4">
                          <Button className={`bg-gradient-to-r ${project.color} text-white hover:shadow-lg transition-all duration-300`}>
                            <Github className="mr-2 h-4 w-4" />
                            View Code
                          </Button>
                          <Button variant="outline" className="border-gray-300 hover:border-gray-400">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Live Demo
                          </Button>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}