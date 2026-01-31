import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const menuItems = ['about', 'work', 'contact'];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="absolute top-full left-0 right-0 bg-[#0a0a0a]/95 backdrop-blur-sm shadow-lg mx-4 rounded-lg overflow-hidden"
        >
          <nav className="py-2">
            {menuItems.map((item) => (
              <motion.button
                key={item}
                onClick={() => scrollToSection(item)}
                className="w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 capitalize transition-colors"
                whileTap={{ scale: 0.98 }}
              >
                {item}
              </motion.button>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;