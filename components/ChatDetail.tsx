
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Camera, Send, Image as ImageIcon, Flame, MoreVertical, Phone, Video, Zap } from 'lucide-react';

interface ChatDetailProps {
  onBack: () => void;
  onInteraction: () => void;
  isNew: boolean;
}

interface Message {
  id: string;
  text?: string;
  image?: string; // Gradient class for mock images
  sender: 'me' | 'them';
  timestamp: string;
  type: 'text' | 'image';
}

const INITIAL_MESSAGES: Message[] = [
  { id: '1', text: '¡Hola! ¿Listo para la racha de hoy?', sender: 'them', timestamp: '09:41', type: 'text' },
  { id: '2', text: 'Sí, acabo de terminar el reto de la foto 📸', sender: 'me', timestamp: '09:42', type: 'text' },
  { id: '3', image: 'bg-gradient-to-br from-purple-600 to-blue-500', sender: 'me', timestamp: '09:42', type: 'image' },
  { id: '4', text: '¡Quedó genial! 🔥', sender: 'them', timestamp: '09:43', type: 'text' },
];

const ChatDetail: React.FC<ChatDetailProps> = ({ onBack, onInteraction, isNew }) => {
  const [messages, setMessages] = useState<Message[]>(isNew ? [] : INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    // Register the chat interaction
    onInteraction();

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text',
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputValue('');
    simulateReply();
  };

  const handleSendPhoto = () => {
    onInteraction();
    
    const newMessage: Message = {
      id: Date.now().toString(),
      image: 'bg-gradient-to-br from-orange-500 to-pink-600', // Mock photo
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'image',
    };
    setMessages((prev) => [...prev, newMessage]);
    simulateReply();
  };

  const handleIgniteStreak = () => {
    onInteraction();
    
    const newMessage: Message = {
        id: Date.now().toString(),
        text: '¡Racha encendida! 🔥',
        sender: 'me',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text',
    };
    setMessages((prev) => [...prev, newMessage]);
    simulateReply();
  };

  const simulateReply = () => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        text: '¡Eso cuenta para la racha! 🔥 Sigamos así.',
        sender: 'them',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text',
      };
      setMessages((prev) => [...prev, reply]);
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[60] bg-black flex flex-col font-sans"
    >
      {/* --- HEADER --- */}
      <div className="px-4 pt-12 pb-4 bg-black/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between shadow-lg z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors">
            <ArrowLeft className="text-white" />
          </button>
          
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                {/* Mock Avatar */}
                <div className="w-full h-full bg-gray-800 text-xs flex items-center justify-center font-bold text-gray-400">NI</div>
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-black rounded-full" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <h2 className="font-bold text-white text-lg leading-none">Nicolin</h2>
              <div className="flex items-center gap-1 px-2 py-0.5 bg-orange-500/10 rounded-full border border-orange-500/20">
                <Flame size={12} className="text-orange-500 fill-orange-500" />
                <span className="text-[10px] font-bold text-orange-400">12 DÍAS</span>
              </div>
            </div>
            <span className="text-xs text-green-400 font-medium">En línea</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-gray-400">
           <Phone size={20} className="hover:text-white cursor-pointer" />
           <Video size={20} className="hover:text-white cursor-pointer" />
           <MoreVertical size={20} className="hover:text-white cursor-pointer" />
        </div>
      </div>

      {/* --- MESSAGES AREA --- */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-6 bg-[#050505]"
      >
        {messages.length === 0 ? (
            /* EMPTY STATE - IGNITE STREAK */
            <div className="h-full flex flex-col items-center justify-center pb-20">
                <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', duration: 0.8 }}
                    className="relative mb-8 group cursor-pointer"
                    onClick={handleIgniteStreak}
                >
                    <div className="absolute inset-0 bg-orange-500 rounded-full blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                    <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.4)] group-active:scale-95 transition-transform">
                        <Flame size={64} className="text-white fill-white drop-shadow-md" />
                    </div>
                    {/* Animated Particles */}
                    <div className="absolute top-0 right-0 w-3 h-3 bg-yellow-300 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="absolute bottom-2 left-2 w-2 h-2 bg-orange-200 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                </motion.div>
                
                <h3 className="text-2xl font-bold text-white mb-2">Comienza una racha</h3>
                <p className="text-gray-400 text-center max-w-[240px] mb-8">
                    Envía un mensaje o una foto para encender el fuego con Nicolin.
                </p>

                <button 
                   onClick={handleIgniteStreak}
                   className="px-8 py-3 rounded-full bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 transition-all flex items-center gap-2"
                >
                    <Zap size={18} className="text-yellow-400 fill-yellow-400" />
                    Encender ahora
                </button>
            </div>
        ) : (
            <>
                <div className="text-center py-6">
                <p className="text-xs text-gray-600 font-medium uppercase tracking-widest">Hoy, 9:41 AM</p>
                </div>

                <AnimatePresence initial={false}>
                {messages.map((msg) => (
                    <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`flex w-full ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                    >
                    <div className={`flex flex-col max-w-[75%] ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                        
                        {msg.type === 'image' ? (
                        <div className={`rounded-2xl overflow-hidden p-1 shadow-lg mb-1 ${
                            msg.sender === 'me' ? 'bg-gradient-to-r from-blue-600 to-cyan-500' : 'bg-[#1A1A1A] border border-white/10'
                        }`}>
                            <div className={`w-48 h-64 rounded-xl ${msg.image}`} />
                        </div>
                        ) : (
                        <div className={`px-5 py-3 rounded-2xl text-[15px] leading-relaxed shadow-sm mb-1 ${
                            msg.sender === 'me' 
                            ? 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white rounded-tr-none' 
                            : 'bg-[#1A1A1A] border border-white/10 text-gray-100 rounded-tl-none'
                        }`}>
                            {msg.text}
                        </div>
                        )}
                        
                        <span className="text-[10px] text-gray-600 font-medium px-1">
                        {msg.timestamp} {msg.sender === 'me' && '• Leído'}
                        </span>
                    </div>
                    </motion.div>
                ))}
                </AnimatePresence>
            </>
        )}
        
        {isTyping && (
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
             <div className="bg-[#1A1A1A] px-4 py-3 rounded-2xl rounded-tl-none flex gap-1 items-center border border-white/10">
               <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}/>
               <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}/>
               <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}/>
             </div>
           </motion.div>
        )}
      </div>

      {/* --- INPUT AREA --- */}
      <div className="p-4 bg-black/90 backdrop-blur-md border-t border-white/10 flex items-center gap-3 pb-8">
        <button 
          onClick={handleSendPhoto}
          className="p-3 bg-[#1A1A1A] rounded-full text-cyan-400 hover:bg-cyan-500/10 transition-colors border border-white/5 active:scale-95"
        >
          <Camera size={24} />
        </button>
        
        <div className="flex-1 relative">
           <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Envía un mensaje..."
              className="w-full bg-[#1A1A1A] text-white rounded-full py-3.5 pl-5 pr-12 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 border border-white/5 placeholder-gray-500"
           />
           <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-white">
              <ImageIcon size={20} />
           </button>
        </div>

        <button 
          onClick={handleSendMessage}
          disabled={!inputValue.trim()}
          className={`p-3 rounded-full transition-all duration-300 shadow-lg ${
             inputValue.trim() 
               ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white scale-100' 
               : 'bg-[#1A1A1A] text-gray-600 scale-95'
          }`}
        >
          <Send size={20} fill={inputValue.trim() ? "currentColor" : "none"} />
        </button>
      </div>
    </motion.div>
  );
};

export default ChatDetail;
