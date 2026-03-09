import React, { useState, useEffect } from 'react';
import { Sparkles, Layout, Briefcase, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const [active, setActive] = useState('Home');
  const items = [
    { name: 'Home', icon: Sparkles, id: 'hero' },
    { name: 'Services', icon: Layout, id: 'services' },
    { name: 'Work', icon: Briefcase, id: 'work' },
    { name: 'Contact', icon: Mail, id: 'contact' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const matched = items.find(item => item.id === entry.target.id);
            if (matched) setActive(matched.name);
          }
        });
      }, { threshold: 0.3 }
    );
    items.forEach(item => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
  };

  return (
    <motion.div initial={{ x: -100 }} animate={{ x: 0 }} className="fixed left-6 top-1/2 -translate-y-1/2 z-[100] flex-col gap-4 p-2 bg-white/50 backdrop-blur-2xl border border-slate-200 shadow-xl rounded-full hidden lg:flex pointer-events-auto">
      {items.map((item) => (
        <button key={item.name} onClick={() => scrollTo(item.id)} className={`relative group p-3 rounded-full transition-all duration-500 ${active === item.name ? 'bg-[#0B1120] text-white shadow-lg' : 'text-slate-600 hover:text-slate-900'}`}>
          <item.icon size={18} />
          <span className="absolute left-16 px-4 py-2 bg-[#0B1120] text-white text-[10px] font-black uppercase tracking-widest rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">{item.name}</span>
        </button>
      ))}
    </motion.div>
  );
};

export default Sidebar;