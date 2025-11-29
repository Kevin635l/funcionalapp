import React from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

interface WelcomeScreenProps {
  onNext: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNext }) => {
  return (
    <motion.div 
      className="w-full h-full flex flex-col items-center justify-between px-6 py-12 bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <div className="mb-10 scale-125">
          <Logo opacity={1} />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            ¡Listo, ya estás dentro!
          </h2>
          <p className="text-gray-300 text-lg font-medium">
            Es hora de comenzar tu racha.
          </p>
        </motion.div>
      </div>

      <motion.button
        onClick={onNext}
        className="w-full max-w-sm bg-white text-black font-bold text-lg py-4 rounded-2xl shadow-lg active:scale-95 transition-transform"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        Comenzar
      </motion.button>
    </motion.div>
  );
};

export default WelcomeScreen;