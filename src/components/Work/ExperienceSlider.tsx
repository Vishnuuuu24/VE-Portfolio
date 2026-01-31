import React from 'react';
import { motion } from 'framer-motion';
import GradientContainer from '../GradientContainer';
import { expertise } from '../../data/expertise';

export const ExperienceSlider = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-white mb-6">Technical Expertise</h3>
      <div className="grid gap-4">
        {expertise.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <GradientContainer>
              <div className="p-6">
                <p className="text-gray-200">
                  • {item.point}
                </p>
              </div>
            </GradientContainer>
          </motion.div>
        ))}
      </div>
    </div>
  );
};