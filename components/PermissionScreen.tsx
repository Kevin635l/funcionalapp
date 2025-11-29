import React from 'react';
import { motion } from 'framer-motion';

interface PermissionScreenProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
  onAction: () => void;
}

const PermissionScreen: React.FC<PermissionScreenProps> = ({ 
  icon, 
  title, 
  description, 
  buttonText, 
  onAction 
}) => {
  return (
    <motion.div 
      className="w-full h-full flex flex-col items-center justify-between px-8 py-12 bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8">
        <motion.div 
          className="p-6 bg-white/10 rounded-full"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {icon}
        </motion.div>
        
        <div className="space-y-4">
          <motion.h2 
            className="text-2xl font-bold text-white"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {title}
          </motion.h2>
          <motion.p 
            className="text-gray-400 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {description}
          </motion.p>
        </div>
      </div>

      <motion.button
        onClick={onAction}
        className="w-full max-w-sm bg-white text-black font-bold text-lg py-4 rounded-2xl shadow-lg active:scale-95 transition-transform"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        {buttonText}
      </motion.button>
    </motion.div>
  );
};

export default PermissionScreen;