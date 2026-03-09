import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Menu, X, Layout, Briefcase, Mail, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';


const Navigation = ({ scrollTo }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [activeTab, setActiveTab] = useState('hero'); 
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  
  const [isAtTop, setIsAtTop] = useState(true);
  
  const scrollTimeout = useRef(null);

  useEffect(() => {
    const sections = ['hero', 'services', 'work', 'contact'];
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', 
      threshold: 0.1
    };
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveTab(entry.target.id);
      });
    };
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsAtTop(currentScrollY < 20);

      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      setIsVisible(true);
      if (currentScrollY > 50) {
        scrollTimeout.current = setTimeout(() => {
          setIsVisible(false);
        }, 1500); 
      }
    };
    window.addEventListener('scroll', handleScroll);
    
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  const isTransparent = isAtTop && !isHovered && !isOpen;

  // Mapping for navigation items to ensure correct ID routing
  const navItems = [
    { name: 'Home', id: 'hero', icon: Home },
    { name: 'Services', id: 'services', icon: Layout },
    { name: 'Work', id: 'work', icon: Briefcase }, 
    { name: 'Contact', id: 'contact', icon: Mail }
  ];

  return (
    <>
      <div onMouseEnter={() => setIsHovered(true)} className="fixed top-0 left-0 w-full h-3 z-[110]" />

      <motion.nav 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        animate={{ 
          y: (isVisible || isHovered || isOpen) ? 0 : -110,
          opacity: (isVisible || isHovered || isOpen) ? 1 : 0
        }}
        transition={{ type: "spring", stiffness: 240, damping: 24 }}
        className={`fixed top-0 left-0 w-full z-[100] h-16 md:h-20 transition-all duration-300 ${
          isTransparent 
            ? 'bg-transparent border-transparent shadow-none' 
            : 'bg-white/90 backdrop-blur-xl border-b border-slate-200/50 shadow-sm'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 lg:px-24 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => scrollTo('hero')}>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300 shadow-sm ${isTransparent ? 'bg-white' : 'bg-slate-900'}`}>
              <Sparkles className={isTransparent ? 'text-slate-900' : 'text-white'} size={16} />
            </div>
            <span className={`text-lg font-black tracking-tighter uppercase italic transition-colors duration-300 ${isTransparent ? 'text-white' : 'text-slate-900'}`}>Iterra</span>
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <button 
              onClick={() => scrollTo('contact')}
              className={`px-4 md:px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all active:scale-90 shadow-sm ${
                isTransparent 
                  ? 'bg-white text-slate-900 hover:bg-sky-500 hover:text-white' 
                  : 'bg-slate-900 text-white hover:bg-sky-500'
              }`}
            >
              <span className="hidden xs:inline">Start Project</span>
              <span className="xs:hidden">Start</span>
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className={`lg:hidden p-2 rounded-full shadow-sm transition-colors border ${
                isTransparent ? 'text-white bg-white/10 border-white/10 hover:bg-white/20' : 'text-slate-900 bg-slate-100 border-slate-200 hover:bg-slate-200'
              }`}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Desktop Side Navigation */}
      <motion.div initial={{ x: -100 }} animate={{ x: 0 }} className="fixed left-6 top-1/2 -translate-y-1/2 z-[100] flex flex-col gap-4 p-2 bg-white/50 backdrop-blur-2xl border border-slate-200 shadow-xl rounded-full hidden lg:flex">
        {navItems.map((item) => (
          <button 
            key={item.id} 
            onClick={() => scrollTo(item.id)}
            className={`p-3 rounded-full transition-all duration-500 relative group ${activeTab === item.id ? 'bg-slate-900 text-white scale-110 shadow-lg' : 'text-slate-500 hover:text-slate-900 hover:bg-white'}`}
          >
            <item.icon size={18} />
            <span className="absolute left-16 px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl">
              {item.name}
            </span>
          </button>
        ))}
      </motion.div>

      {/* Immersive Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[120] bg-[#0B1120]/95 backdrop-blur-2xl flex flex-col items-center justify-center lg:hidden overflow-hidden"
          >
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-0 w-64 h-64 bg-sky-500/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />

            <button 
              onClick={() => setIsOpen(false)} 
              className="absolute top-6 right-6 p-3 bg-white/10 border border-white/10 rounded-full text-white hover:bg-white/20 transition-all"
            >
              <X size={24}/>
            </button>
             
            <div className="flex flex-col items-center gap-8 z-10">
              {navItems.map((item, i) => (
                <motion.button 
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
                  onClick={() => { scrollTo(item.id); setIsOpen(false); }} 
                  className={`text-4xl font-black uppercase tracking-tighter transition-all duration-300 ${
                    activeTab === item.id 
                      ? 'text-sky-400 scale-110 drop-shadow-[0_0_15px_rgba(56,189,248,0.4)]' 
                      : 'text-slate-400 hover:text-white hover:scale-105'
                  }`}
                >
                  {item.name}
                </motion.button>
              ))}
            </div>
            
            {/* Decorative bottom text */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500"
            >
              Iterra Studio
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;