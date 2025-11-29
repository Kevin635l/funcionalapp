import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Zap, ScanLine, Aperture, Flame } from 'lucide-react';

interface GuideScreenProps {
  onComplete: () => void;
}

// --- OPTIMIZED BACKGROUND (GPU ACCELERATED) ---
// We use opacity transitions between static divs instead of changing gradient strings to prevent repaints.
const AuroraBackground = React.memo(({ step }: { step: number }) => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-black pointer-events-none">
      {/* Base Dark Layer */}
      <div className="absolute inset-0 bg-gray-900" />

      {/* Layer 1: Cool Blue (Step 0) */}
      <div 
        className="absolute top-[-20%] left-[-20%] w-[140%] h-[80%] bg-gradient-to-br from-blue-900/60 via-indigo-900/40 to-transparent blur-[80px] rounded-full transform-gpu transition-opacity duration-1000 ease-in-out"
        style={{ opacity: step === 0 ? 1 : 0 }}
      />
      
      {/* Layer 2: Calm Teal (Step 1) */}
      <div 
        className="absolute top-[-20%] right-[-20%] w-[140%] h-[80%] bg-gradient-to-bl from-orange-900/60 via-red-900/40 to-transparent blur-[80px] rounded-full transform-gpu transition-opacity duration-1000 ease-in-out"
        style={{ opacity: step === 1 ? 1 : 0 }}
      />

      {/* Layer 3: Energetic Red (Step 2) */}
      <div 
        className="absolute bottom-[-20%] left-[-10%] w-[140%] h-[80%] bg-gradient-to-tr from-cyan-900/60 via-blue-900/40 to-transparent blur-[80px] rounded-full transform-gpu transition-opacity duration-1000 ease-in-out"
        style={{ opacity: step === 2 ? 1 : 0 }}
      />

      {/* Layer 4: Success Cyan (Step 3) */}
      <div 
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-emerald-900/30 via-transparent to-black blur-[60px] transform-gpu transition-opacity duration-1000 ease-in-out"
        style={{ opacity: step === 3 ? 1 : 0 }}
      />
      
      {/* Persistent Animated Orb - Uses translate3d for GPU */}
      <motion.div 
        className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[60%] bg-blue-600/10 blur-[100px] rounded-full"
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
        style={{ willChange: "transform, opacity" }}
      />

      {/* Noise Overlay (Static, lightweight) */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
});

// --- OPTIMIZED 3D ROBOT (NO SVG FILTERS) ---
// Removed <filter> tags which kill mobile performance. Replaced with CSS shadows.
const YoetBotHighFidelity = React.memo(({ mood }: { mood: 'happy' | 'thinking' | 'active' | 'success' }) => {
  // Eye Colors
  const eyeColor = mood === 'active' ? '#06B6D4' : mood === 'success' ? '#10B981' : (mood === 'thinking' ? '#F97316' : '#3B82F6'); 
  
  // Animation variants mapped to mood to avoid inline logic
  const robotVariants = {
    happy: { y: [0, -10, 0], rotate: [0, 1, 0] },
    thinking: { y: [0, -5, 0], rotate: [0, -1, 0] },
    active: { y: [0, -2, 0], scale: [1, 1.02, 1] },
    success: { y: [0, -15, 0], scale: [1, 1.1, 1] }
  };

  return (
    <div className="relative w-64 h-64 flex items-center justify-center transform-gpu">
      <motion.div
        animate={robotVariants[mood]}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
        className="relative w-full h-full drop-shadow-2xl"
        style={{ willChange: "transform" }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
            <linearGradient id="visorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>

          {/* Body */}
          <path d="M50 60 C50 20 150 20 150 60 V130 C150 160 50 160 50 130 Z" fill="url(#bodyGrad)" />
          {/* Inner Rim Highlight (Simulated 3D) */}
          <path d="M55 65 C55 30 145 30 145 65 V125 C145 150 55 150 55 125 Z" fill="none" stroke="white" strokeOpacity="0.5" strokeWidth="2" />

          {/* Visor */}
          <rect x="60" y="55" width="80" height="50" rx="16" fill="url(#visorGrad)" stroke="#1E293B" strokeWidth="2" />

          {/* Eyes Group - CSS Glow instead of SVG Filter */}
          <g>
             {mood === 'happy' || mood === 'success' ? (
               <>
                 <circle cx="80" cy="80" r="8" fill={eyeColor} />
                 <circle cx="120" cy="80" r="8" fill={eyeColor} />
                 {/* Smile */}
                 <path d="M 90 95 Q 100 102 110 95" stroke={eyeColor} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
               </>
             ) : mood === 'active' ? (
                <>
                  <rect x="72" y="78" width="16" height="4" fill={eyeColor} rx="2" />
                  <rect x="112" y="78" width="16" height="4" fill={eyeColor} rx="2"/>
                </>
             ) : (
               <>
                 <circle cx="80" cy="80" r="6" fill={eyeColor} />
                 <circle cx="120" cy="80" r="6" fill={eyeColor} />
               </>
             )}
          </g>

          {/* Headphones */}
          <path d="M 40 80 L 50 80" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
          <path d="M 160 80 L 150 80" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
          <circle cx="35" cy="80" r="8" fill="#F1F5F9" />
          <circle cx="165" cy="80" r="8" fill="#F1F5F9" />
          
          {/* Floating Hands (Separate Motion) */}
          <motion.circle 
            cx="25" cy="120" r="16" fill="url(#bodyGrad)" 
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle 
            cx="175" cy="120" r="16" fill="url(#bodyGrad)"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          />
        </svg>
      </motion.div>
    </div>
  );
});

// --- MAIN SCREEN ---
const GuideScreen: React.FC<GuideScreenProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  
  // Memoize robot mood to prevent calc on every render
  const robotState = useMemo(() => {
    if (step === 0) return 'happy';
    if (step === 1) return 'thinking'; // Warm Fire Mood
    if (step === 2) return 'active';
    return 'success';
  }, [step]);

  const nextStep = () => setStep(prev => prev + 1);

  return (
    <div className="w-full h-full bg-black text-white flex flex-col relative overflow-hidden font-sans">
      
      <AuroraBackground step={step} />

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full pt-12 px-6 z-20 flex justify-between items-center">
        <div className="flex gap-2">
           {[0, 1, 2, 3].map((i) => (
             <div 
               key={i}
               className={`h-1.5 rounded-full transition-all duration-500 ease-out ${
                 i === step ? 'w-6 bg-white' : i < step ? 'w-2 bg-white/80' : 'w-2 bg-white/20'
               }`}
             />
           ))}
        </div>
        <button onClick={onComplete} className="text-xs font-bold text-white/50 uppercase tracking-widest hover:text-white transition-colors p-2">
          Saltar
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative z-10 w-full max-w-md mx-auto px-6">
        
        <div className="mb-2 mt-4 flex justify-center">
          <YoetBotHighFidelity mood={robotState} />
        </div>

        <div className="w-full min-h-[320px] flex flex-col justify-end pb-8">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <ContentCard key="step0">
                <GradientText>Drako</GradientText>
                <Title>Tu compañero digital</Title>
                <Description>
                  ¡Hola! Soy Drako. Estoy aquí para hacer tus días más productivos y divertidos.
                </Description>
                <ActionButton onClick={nextStep} color="blue">
                   ¡Mucho gusto!
                </ActionButton>
              </ContentCard>
            )}

            {step === 1 && (
              <ContentCard key="step1">
                 <div className="mb-4 flex justify-center">
                   <div className="relative p-5 bg-orange-500/10 rounded-full ring-1 ring-orange-500/20 shadow-[0_0_25px_rgba(249,115,22,0.4)]">
                     <motion.div
                        animate={{ 
                          scale: [1, 1.15, 1],
                          filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"]
                        }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                     >
                       <Flame size={48} className="text-orange-500 fill-orange-600 drop-shadow-md" />
                     </motion.div>
                     
                     {/* Inner Sparks for animation detail */}
                     <motion.div
                       className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-yellow-300 rounded-full blur-[1px]"
                       animate={{ 
                         y: [0, -12], 
                         x: [0, 4],
                         opacity: [1, 0]
                       }}
                       transition={{ duration: 0.8, repeat: Infinity, ease: "easeOut" }}
                     />
                     <motion.div
                       className="absolute top-1/2 left-1/2 w-1 h-1 bg-orange-200 rounded-full blur-[1px]"
                       animate={{ 
                         y: [0, -10], 
                         x: [0, -4],
                         opacity: [1, 0]
                       }}
                       transition={{ duration: 1.1, repeat: Infinity, ease: "easeOut", delay: 0.3 }}
                     />
                   </div>
                 </div>
                <Title>Rachas Diarias</Title>
                <Description>
                  Cada día recibirás un micro-reto. Complétalo para mantener tu fuego encendido.
                </Description>
                <ActionButton onClick={nextStep} color="orange">
                   Muéstrame un ejemplo
                </ActionButton>
              </ContentCard>
            )}

            {step === 2 && (
              <ContentCard key="step2">
                 <InteractiveScanner onScanComplete={nextStep} />
              </ContentCard>
            )}

            {step === 3 && (
              <ContentCard key="step3">
                <div className="text-center mb-4">
                  <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }} 
                    className="inline-flex p-4 bg-green-500/20 rounded-full text-green-400 mb-2 border border-green-500/30"
                  >
                    <Zap size={40} className="fill-current" />
                  </motion.div>
                </div>
                <Title>¡Excelente!</Title>
                <Description>
                   Ya tienes lo básico. Es hora de comenzar tu primera racha real.
                </Description>
                <ActionButton onClick={onComplete} color="green" icon={<ChevronRight/>}>
                   Ir al Inicio
                </ActionButton>
              </ContentCard>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// --- SUBCOMPONENTS (Optimized) ---

// Removed backdrop-blur for smoother animation on low-end devices, added will-change
const ContentCard: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -20, scale: 0.95 }}
    transition={{ type: "spring", damping: 25, stiffness: 400 }} // Stiffer spring for snappier feel
    className="bg-[#0A0A0A]/90 border border-white/10 rounded-[2rem] p-6 shadow-2xl flex flex-col gap-4 text-center items-center backdrop-blur-md"
    style={{ willChange: "transform, opacity" }}
  >
    {children}
  </motion.div>
);

const Title: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-3xl font-bold text-white tracking-tight">{children}</h2>
);

const Description: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-lg text-gray-300 font-medium leading-relaxed">{children}</p>
);

const GradientText: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-sm font-bold uppercase tracking-widest bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
    {children}
  </span>
);

const ActionButton: React.FC<{ onClick: () => void; children: React.ReactNode; color: 'blue' | 'purple' | 'green' | 'orange'; icon?: React.ReactNode }> = ({ onClick, children, color, icon }) => {
  const gradients = {
    blue: "from-blue-600 to-cyan-500",
    purple: "from-violet-600 to-fuchsia-500",
    green: "from-emerald-500 to-teal-400",
    orange: "from-orange-600 to-red-500",
  };

  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      className={`w-full py-4 rounded-2xl font-bold text-lg text-white shadow-lg bg-gradient-to-r ${gradients[color]} flex items-center justify-center gap-2 mt-2 relative overflow-hidden`}
      style={{ willChange: "transform" }}
    >
      <span className="relative z-10 flex items-center gap-2">{children} {icon}</span>
    </motion.button>
  );
};

// --- INTERACTIVE SCANNER (Optimized) ---
const InteractiveScanner: React.FC<{ onScanComplete: () => void }> = ({ onScanComplete }) => {
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      onScanComplete();
    }, 2000);
  };

  // Static background pattern to avoid recalc
  const bgPattern = {
    backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
    backgroundSize: '30px 30px'
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="relative w-full aspect-video bg-gray-900 rounded-xl overflow-hidden border border-white/20 group transform-gpu">
        
        {/* Static Grid */}
        <div className="absolute inset-0 opacity-30" style={bgPattern} />

        <div className="absolute top-2 left-2 flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] font-mono text-red-400 uppercase">REC</span>
        </div>
        
        <div className="absolute inset-0 flex items-center justify-center">
            {!scanning ? (
              <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2 }}>
                <Aperture className="text-white/20 w-16 h-16" />
              </motion.div>
            ) : (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.5 }}
                 animate={{ opacity: 1, scale: 1.2, rotate: 180 }}
                 transition={{ duration: 1.5 }}
               >
                 <ScanLine className="text-cyan-400 w-16 h-16" />
               </motion.div>
            )}
        </div>

        {/* Scan Line - CSS Animation for performance */}
        {scanning && (
          <div className="absolute left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.8)] animate-[scan_1.5s_linear_infinite]" 
               style={{ top: 0 }}
          />
        )}
      </div>

      <div className="text-left px-1">
         <h3 className="text-white font-bold text-lg">Reto de prueba</h3>
         <p className="text-sm text-gray-400">Escanea cualquier objeto cercano.</p>
      </div>

      <button 
        onClick={handleScan}
        disabled={scanning}
        className={`w-full py-4 rounded-xl font-bold uppercase tracking-wider text-sm transition-all duration-300
          ${scanning 
            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50' 
            : 'bg-white text-black active:scale-95'}
        `}
      >
        {scanning ? 'Escaneando...' : 'Capturar'}
      </button>

      {/* Inject Keyframes for Scan Line */}
      {/* Moved to global CSS in index.html, this block is here just in case of standalone usage, but optimized out in main */}
    </div>
  );
};

export default GuideScreen;