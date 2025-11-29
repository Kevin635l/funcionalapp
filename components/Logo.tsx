import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  opacity: number;
}

const Logo: React.FC<LogoProps> = ({ opacity }) => {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {/* Custom Icon Graphic - Stylized Arrow Y */}
      <div className="mb-5">
        <svg 
          width="80" 
          height="80" 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            fillRule="evenodd" 
            clipRule="evenodd" 
            d="M50 20L75 45H62V80H38V45H25L50 20ZM15 15L35 35H25L10 20L15 15ZM85 15L65 35H75L90 20L85 15Z" 
            fill="white"
          />
        </svg>
      </div>
      
      {/* Text Wordmark */}
      <h1 className="text-5xl font-extrabold tracking-tight text-white font-sans">
        Yoet
      </h1>
    </motion.div>
  );
};

export default Logo;