import React from 'react';
import { motion, Variants } from 'framer-motion';
import { GoogleIcon } from './GoogleIcon';

interface LoginButtonsProps {
  isVisible: boolean;
  onLogin: () => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Delay between each button
      delayChildren: 0.0,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  },
};

const LoginButtons: React.FC<LoginButtonsProps> = ({ isVisible, onLogin }) => {
  return (
    <motion.div
      className="w-full max-w-sm flex flex-col gap-6 px-8"
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
    >
      {/* Button 1: Iniciar Sesión (Primary) */}
      <motion.button
        variants={itemVariants}
        onClick={onLogin}
        className="w-full bg-white text-black font-bold text-lg py-4 rounded-2xl hover:bg-gray-200 transition-colors shadow-lg active:scale-95"
      >
        Iniciar Sesión
      </motion.button>

      {/* Button 2: Iniciar Sesión con Google (Secondary) */}
      <motion.button
        variants={itemVariants}
        onClick={onLogin}
        className="w-full bg-transparent border border-gray-600 text-white font-medium text-lg py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-white/10 transition-colors active:scale-95"
      >
        <GoogleIcon className="w-6 h-6" />
        <span>Continuar con Google</span>
      </motion.button>

      {/* Button 3: Crear Cuenta (Tertiary/Link) */}
      <motion.button
        variants={itemVariants}
        className="w-full mt-2 text-gray-400 font-medium text-sm hover:text-white transition-colors"
      >
        ¿No tienes cuenta? <span className="underline decoration-gray-500 underline-offset-4">Crear Cuenta</span>
      </motion.button>
    </motion.div>
  );
};

export default LoginButtons;