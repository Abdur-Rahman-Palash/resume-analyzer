'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ResumeUploader from './ResumeUploader';

const Hero: React.FC = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-gray-50">
      <motion.div
        className="text-center max-w-2xl mx-auto px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="text-4xl md:text-6xl font-bold text-gray-900 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Analyze Your Resume Instantly
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-gray-600 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Get skills, experience, and education insights automatically
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <ResumeUploader />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;