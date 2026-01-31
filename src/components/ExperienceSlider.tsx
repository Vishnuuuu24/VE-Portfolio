import React from 'react';
import { motion } from 'framer-motion';
import GradientContainer from './GradientContainer';

const ExperienceSlider = () => {
  return (
    <GradientContainer>
      <div className="p-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-white mb-4">Technical Expertise</h3>
          <p className="text-lg text-gray-300">
            3 years of professional experience in video editing with DaVinci Resolve, 
            crafting compelling visual narratives and delivering high-quality content 
            for diverse clients and projects.
          </p>
        </motion.div>
      </div>
    </GradientContainer>
  );
};

export default ExperienceSlider;