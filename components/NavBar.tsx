
import React from 'react';
import { motion } from 'framer-motion';
import { Home, Users, MessageCircle, User } from 'lucide-react';
import { NavTab } from '../types';

interface NavBarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

const NavBar: React.FC<NavBarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: NavTab.HOME, icon: Home, label: 'Inicio' },
    { id: NavTab.FRIENDS, icon: Users, label: 'Amigos' },
    { id: NavTab.CHAT, icon: MessageCircle, label: 'Chat', isSpecial: true },
    { id: NavTab.PROFILE, icon: User, label: 'Perfil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      {/* Gradient Fade for content scrolling behind */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none" />

      {/* Nav Container */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative px-6 pb-8 pt-4 flex justify-between items-end max-w-md mx-auto"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;

          if (item.isSpecial) {
            // Special Chat Button Styling
            return (
              <motion.button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                whileTap={{ scale: 0.9 }}
                className="relative -top-4 group"
              >
                <div className={`
                  w-16 h-16 rounded-2xl flex items-center justify-center
                  bg-gradient-to-br from-blue-600 to-cyan-500
                  shadow-[0_10px_30px_-10px_rgba(6,182,212,0.6)]
                  border border-white/20 backdrop-blur-sm
                  transition-transform duration-300
                  ${isActive ? 'scale-110 ring-2 ring-white/50' : 'opacity-90 hover:opacity-100 hover:-translate-y-1'}
                `}>
                  <Icon 
                    size={32} 
                    className="text-white fill-white/20" 
                    strokeWidth={2}
                  />
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-40 rounded-full -z-10 group-hover:opacity-60 transition-opacity" />
              </motion.button>
            );
          }

          // Standard Nav Items
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className="flex flex-col items-center gap-1.5 p-2 min-w-[60px] relative group"
            >
              <motion.div
                animate={{ 
                  color: isActive ? '#FFFFFF' : '#6B7280',
                  scale: isActive ? 1.1 : 1,
                }}
              >
                <Icon 
                  size={26} 
                  strokeWidth={isActive ? 2.5 : 2}
                  className="transition-colors duration-300"
                />
              </motion.div>
              
              {/* Animated Indicator Dot */}
              {isActive && (
                <motion.div 
                  layoutId="nav-dot"
                  className="absolute -bottom-1 w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white]"
                />
              )}
            </button>
          );
        })}
      </motion.div>
    </div>
  );
};

export default NavBar;
