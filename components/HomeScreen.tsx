
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageSquare, Share2, MoreHorizontal, Flame, ChevronRight, Search, UserPlus } from 'lucide-react';
import TopBar from './TopBar';
import NavBar from './NavBar';
import ChatDetail from './ChatDetail';
import { NavTab } from '../types';

// Mock Data for the Feed
const MOCK_POSTS = [
  {
    id: 1,
    user: 'Drako Bot',
    handle: '@drako_guide',
    time: '2m',
    avatar: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    content: '¡La primera racha del día ha comenzado! 🚀 ¿Quién más ya completó su objetivo matutino?',
    imageGradient: 'from-indigo-500 via-purple-500 to-pink-500',
    likes: 1240,
    comments: 45
  },
  {
    id: 2,
    user: 'Sofia M.',
    handle: '@sofia_design',
    time: '15m',
    avatar: 'bg-gradient-to-br from-orange-400 to-red-500',
    content: 'Reto de fotografía completado. La luz de hoy estaba increíble. 📸✨ #YoetDaily',
    imageGradient: 'from-gray-800 to-gray-900', // Placeholder for a photo
    likes: 856,
    comments: 23
  },
  {
    id: 3,
    user: 'Carlos R.',
    handle: '@carlos_dev',
    time: '1h',
    avatar: 'bg-gradient-to-br from-green-400 to-emerald-600',
    content: 'Nada como empezar el día con disciplina. ¡Vamos por esa racha de 30 días! 🔥',
    imageGradient: 'from-emerald-900 to-teal-800',
    likes: 2100,
    comments: 102
  }
];

const HomeScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>(NavTab.HOME);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [activeChats, setActiveChats] = useState<Set<string>>(new Set());

  const handleChatInteraction = () => {
    if (selectedChatId) {
      setActiveChats(prev => new Set(prev).add(selectedChatId));
    }
  };

  // If a chat is selected, we only render the ChatDetail overlay
  if (selectedChatId) {
    return (
      <ChatDetail 
        onBack={() => setSelectedChatId(null)} 
        onInteraction={handleChatInteraction}
        isNew={!activeChats.has(selectedChatId)}
      />
    );
  }

  return (
    <div className="w-full h-full bg-black text-white flex flex-col relative overflow-hidden">
      
      <TopBar />

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden pt-24 pb-32 no-scrollbar scroll-smooth">
        <AnimatePresence mode="wait">
          
          {activeTab === NavTab.HOME && (
            <motion.div 
              key="feed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-4 flex flex-col gap-6"
            >
              <h2 className="text-2xl font-bold px-2 mb-2 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
                Tu Feed
              </h2>

              {MOCK_POSTS.map((post, index) => (
                <FeedCard key={post.id} post={post} index={index} />
              ))}
              
              {/* Bottom Spacer for Scroll */}
              <div className="h-12" />
            </motion.div>
          )}

          {activeTab === NavTab.FRIENDS && (
             <FriendsView onSelectChat={(id) => setSelectedChatId(id)} />
          )}
          
          {activeTab === NavTab.CHAT && (
             <ChatListView 
                activeChats={activeChats} 
                onSelectChat={(id) => setSelectedChatId(id)} 
             />
          )}
          
          {activeTab === NavTab.PROFILE && <PlaceholderView title="Perfil" icon="👤" />}

        </AnimatePresence>
      </div>

      <NavBar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

// --- Subcomponents ---

const FriendsView: React.FC<{ onSelectChat: (id: string) => void }> = ({ onSelectChat }) => (
  <motion.div 
    key="friendsList"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="px-4"
  >
     <div className="flex justify-between items-center mb-6 px-2">
       <h2 className="text-2xl font-bold text-white">Amigos</h2>
       <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
         <UserPlus size={20} className="text-white" />
       </button>
     </div>
     
     <div className="bg-[#111] rounded-2xl p-3 mb-6 flex items-center gap-3 border border-white/5">
        <Search size={18} className="text-gray-500" />
        <span className="text-gray-500 text-sm">Buscar amigos...</span>
     </div>

     <div className="flex flex-col gap-2">
        {/* Friend Item: Nicolin */}
        <div 
          onClick={() => onSelectChat('nicolin')}
          className="flex items-center gap-4 p-4 rounded-3xl bg-[#0F0F0F] border border-white/5 hover:bg-[#1A1A1A] active:scale-98 transition-all cursor-pointer"
        >
           <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                 <span className="font-bold text-gray-400">NI</span>
              </div>
           </div>
           
           <div className="flex-1">
              <h3 className="font-bold text-white text-lg">Nicolin</h3>
              <p className="text-gray-400 text-sm">¡Listo para la racha!</p>
           </div>
           
           <button className="px-4 py-2 rounded-full bg-white text-black font-bold text-xs hover:bg-gray-200 transition-colors">
             Mensaje
           </button>
        </div>
     </div>
  </motion.div>
);

const ChatListView: React.FC<{ activeChats: Set<string>; onSelectChat: (id: string) => void }> = ({ activeChats, onSelectChat }) => (
  <motion.div 
    key="chatList"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="px-4"
  >
     <h2 className="text-2xl font-bold px-2 mb-6 text-white">Mensajes</h2>
     
     {/* Search Bar Placeholder */}
     <div className="bg-[#111] rounded-2xl p-3 mb-6 flex items-center gap-3 border border-white/5">
        <Search size={18} className="text-gray-500" />
        <span className="text-gray-500 text-sm">Buscar chats...</span>
     </div>

     <div className="flex flex-col gap-2">
        {activeChats.has('nicolin') ? (
          /* Chat Item: Nicolin (Only visible if active) */
          <div 
            onClick={() => onSelectChat('nicolin')}
            className="group flex items-center gap-4 p-4 rounded-3xl bg-[#0F0F0F] border border-white/5 hover:bg-[#1A1A1A] active:scale-98 transition-all cursor-pointer relative overflow-hidden"
          >
             {/* Highlight Glow */}
             <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity" />
             
             <div className="relative">
               <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 p-[2px]">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                     <span className="font-bold text-gray-400">NI</span>
                  </div>
               </div>
               <div className="absolute -bottom-1 -right-1 bg-black p-0.5 rounded-full">
                  <div className="w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
               </div>
             </div>
             
             <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                   <h3 className="font-bold text-white text-lg">Nicolin</h3>
                   <span className="text-xs text-gray-500">Ahora</span>
                </div>
                <p className="text-gray-400 text-sm flex items-center gap-1">
                   <span className="text-white font-medium">Tú:</span> ¡Encendimos la racha! 🔥
                </p>
             </div>
             
             <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1 px-2 py-1 bg-orange-500/20 rounded-full border border-orange-500/30">
                   <Flame size={12} className="text-orange-500 fill-orange-500" />
                   <span className="text-[10px] font-bold text-orange-400">1</span>
                </div>
             </div>
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-12 text-center opacity-50">
             <MessageSquare size={48} className="text-gray-600 mb-4" />
             <h3 className="text-xl font-bold text-gray-400">Sin mensajes aún</h3>
             <p className="text-sm text-gray-600 mt-2">Ve a Amigos para iniciar una conversación.</p>
          </div>
        )}
     </div>
  </motion.div>
);


const FeedCard: React.FC<{ post: any; index: number }> = ({ post, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
    className="bg-[#0F0F0F] rounded-3xl overflow-hidden border border-white/5 shadow-2xl group"
  >
    {/* Header */}
    <div className="p-4 flex justify-between items-start">
      <div className="flex gap-3">
        <div className={`w-10 h-10 rounded-full ${post.avatar} shadow-inner border border-white/10`} />
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-sm text-white">{post.user}</h3>
            <span className="text-xs text-gray-500">• {post.time}</span>
          </div>
          <p className="text-xs text-gray-400">{post.handle}</p>
        </div>
      </div>
      <button className="text-gray-500 hover:text-white transition-colors">
        <MoreHorizontal size={20} />
      </button>
    </div>

    {/* Content */}
    <div className="px-4 pb-3">
      <p className="text-sm text-gray-200 leading-relaxed mb-3">
        {post.content}
      </p>
    </div>

    {/* Media Placeholder */}
    <div className={`w-full aspect-[4/3] bg-gradient-to-br ${post.imageGradient} relative`}>
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-10 transition-opacity" />
    </div>

    {/* Actions */}
    <div className="p-4 flex justify-between items-center border-t border-white/5 bg-white/[0.02]">
      <div className="flex gap-6">
        <ActionButton icon={Heart} label={post.likes} activeColor="text-pink-500" />
        <ActionButton icon={MessageSquare} label={post.comments} activeColor="text-blue-500" />
      </div>
      <ActionButton icon={Share2} activeColor="text-green-500" />
    </div>
  </motion.div>
);

const ActionButton: React.FC<{ icon: any; label?: number; activeColor: string }> = ({ icon: Icon, label, activeColor }) => (
  <button className="flex items-center gap-2 group">
    <Icon size={20} className={`text-gray-400 group-hover:${activeColor} transition-colors`} />
    {label && <span className="text-xs font-medium text-gray-500 group-hover:text-white transition-colors">{label}</span>}
  </button>
);

const PlaceholderView: React.FC<{ title: string; icon: string }> = ({ title, icon }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0 }}
    className="w-full h-[60vh] flex flex-col items-center justify-center text-center px-8"
  >
    <div className="text-6xl mb-6 grayscale opacity-50">{icon}</div>
    <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
    <p className="text-gray-500">Esta sección estará disponible muy pronto.</p>
  </motion.div>
);

export default HomeScreen;
