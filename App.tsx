import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Logo from './components/Logo';
import LoginButtons from './components/LoginButtons';
import WelcomeScreen from './components/WelcomeScreen';
import GuideScreen from './components/GuideScreen';
import HomeScreen from './components/HomeScreen';
import { AppPhase, Screen } from './types';

const App: React.FC = () => {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.SPLASH_LOGIN);
  
  // Splash Animation State (Only relevant for SPLASH_LOGIN screen)
  const [phase, setPhase] = useState<AppPhase>(AppPhase.INITIAL);

  // --- Splash Sequence Logic ---
  useEffect(() => {
    if (currentScreen !== Screen.SPLASH_LOGIN) return;

    const timer1 = setTimeout(() => setPhase(AppPhase.LOGO_FADE_IN), 300);
    const timer2 = setTimeout(() => setPhase(AppPhase.LOGO_MOVE), 1300); 
    const timer3 = setTimeout(() => setPhase(AppPhase.LOGIN_READY), 2000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [currentScreen]);

  // --- Actions ---

  const handleLogin = () => {
    setCurrentScreen(Screen.WELCOME);
  };

  const handleWelcomeNext = () => {
    // Navigate to Guide Screen
    setCurrentScreen(Screen.GUIDE);
  };

  const handleGuideComplete = () => {
    // Navigate to Home Screen
    setCurrentScreen(Screen.HOME);
  };

  // --- Rendering Helpers ---

  // Determine Logo Position for Splash/Login
  const isLogoMoved = phase === AppPhase.LOGO_MOVE || phase === AppPhase.LOGIN_READY;
  
  const renderSplashLogin = () => (
    <motion.div 
      key="splash-login"
      className="absolute inset-0 w-full h-full flex flex-col items-center bg-black"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="absolute left-0 right-0 z-20"
        initial={{ top: "50%", y: "-50%", scale: 1 }}
        animate={{ 
          top: isLogoMoved ? "120px" : "50%", 
          y: isLogoMoved ? "0%" : "-50%",
          scale: isLogoMoved ? 0.85 : 1
        }}
        transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <Logo opacity={phase === AppPhase.INITIAL ? 0 : 1} />
      </motion.div>

      <div className="w-full h-full flex flex-col justify-center items-center pt-32 z-10">
         <LoginButtons 
            isVisible={phase === AppPhase.LOGIN_READY} 
            onLogin={handleLogin}
         />
      </div>
    </motion.div>
  );

  return (
    <main className="relative w-full h-screen bg-black text-white overflow-hidden font-sans">
      <AnimatePresence mode="wait">
        
        {currentScreen === Screen.SPLASH_LOGIN && renderSplashLogin()}

        {currentScreen === Screen.WELCOME && (
          <WelcomeScreen key="welcome" onNext={handleWelcomeNext} />
        )}

        {currentScreen === Screen.GUIDE && (
          <GuideScreen key="guide" onComplete={handleGuideComplete} />
        )}

        {currentScreen === Screen.HOME && (
          <HomeScreen key="home" />
        )}

      </AnimatePresence>
    </main>
  );
};

export default App;