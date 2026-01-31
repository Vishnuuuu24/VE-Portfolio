import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import GradientContainer from './GradientContainer';
import { clients } from '../data/clients';

const ClientList = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-white mb-6">Clients & Projects</h3>
      <div className="space-y-4">
        {clients.map((client, index) => {
          const [ref, inView] = useInView({
            threshold: 0.2,
            triggerOnce: true,
          });

          return (
            <motion.div
              key={client.name}
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GradientContainer>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-white mb-2">
                    {client.name}
                  </h4>
                  <p className="text-gray-300">
                    {client.description}
                  </p>
                </div>
              </GradientContainer>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ClientList;