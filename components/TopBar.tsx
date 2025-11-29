
import React from 'react';
import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';

const TopBar: React.FC = () => {
  return (
    <motion.div 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 pt-12 pb-4 flex justify-between items-center bg-black/50 backdrop-blur-xl border-b border-white/5"
    >
      {/* Logo Area */}
      <div className="flex items-center gap-2">
        <svg 
          width="32" 
          height="32" 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
        >
          <path 
            fillRule="evenodd" 
            clipRule="evenodd" 
            d="M50 20L75 45H62V80H38V45H25L50 20ZM15 15L35 35H25L10 20L15 15ZM85 15L65 35H75L90 20L85 15Z" 
            fill="white"
          />
        </svg>
        <span className="text-xl font-bold tracking-tight text-white">Yoet</span>
      </div>

      {/* Notification Bell */}
      <motion.button 
        whileTap={{ scale: 0.9 }}
        className="relative p-2 rounded-full hover:bg-white/10 transition-colors group"
      >
        <Bell size={24} className="text-white group-hover:text-gray-200" />
        {/* Pulse Dot */}
        <span className="absolute top-2 right-2.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
        </span>
      </motion.button>
    </motion.div>
  );
};

export default TopBar;
