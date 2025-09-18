import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { Card } from './ui/card';
import profileImage from 'figma:asset/167c61aac1045147ddc50286de74106d944a2220.png';

export function AboutSection() {
  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-gray-800 dark:via-purple-900 dark:to-blue-900" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full blur-lg opacity-30" />
              <div className="relative w-full h-full rounded-full overflow-hidden shadow-2xl border-4 border-white/20 backdrop-blur-md">
                <img
                  src={profileImage}
                  alt="M. Uday Raja Sekhar Reddy"
                  className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              {/* Floating Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center"
                animate={{ rotate: 360, y: [0, -10, 0] }}
                transition={{ rotate: { duration: 10, repeat: Infinity }, y: { duration: 2, repeat: Infinity } }}
              >
                💡
              </motion.div>
              
              <motion.div
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center"
                animate={{ rotate: -360, y: [0, 10, 0] }}
                transition={{ rotate: { duration: 8, repeat: Infinity }, y: { duration: 2.5, repeat: Infinity } }}
              >
                🚀
              </motion.div>
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Card className="p-6 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/20 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Career Objective</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Aspiring Software Development Engineer (SDE) with a strong foundation in programming, web development, and 
                data analysis. Experienced in building innovative projects ranging from gesture-controlled systems to full-stack 
                applications. Seeking to leverage technical skills and problem-solving ability to contribute to impactful software solutions.
              </p>
            </Card>

            {/* Education Timeline */}
            <Card className="p-6 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/20 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
                <GraduationCap className="mr-3 h-6 w-6 text-blue-500" />
                Education
              </h3>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="relative pl-8"
              >
                <div className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
                <div className="absolute left-2 top-4 w-0.5 h-16 bg-gradient-to-b from-blue-500 to-purple-500" />
                
                <div className="space-y-2">
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
                    B.Tech – Information Technology
                  </h4>
                  <div className="flex items-center text-gray-600 dark:text-gray-300 text-sm space-x-4">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      Kalasalingam Academy of Research and Education, Tamil Nadu
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300 text-sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    Expected Graduation: 2027
                  </div>
                </div>
              </motion.div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}