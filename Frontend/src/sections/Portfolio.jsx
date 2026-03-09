import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Portfolio = () => {
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://iterra-backend-v1.onrender.com/api/admin/all-projects')
      .then(res => res.json())
      .then(res => {
        if (res.success) setWorks(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section id="work" className="min-h-[70vh] md:min-h-screen flex flex-col justify-center bg-[#0B1120] overflow-hidden py-16">
      <div className="px-8 md:px-16 mb-12 md:mb-8">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic leading-[0.9] text-white">Selected<br />Works.</h2>
      </div>

      {works.length > 0 ? (
        <div className="relative w-full">
          {/* Snap scrolling container for mobile */}
          <motion.div className="flex gap-6 px-8 md:px-16 overflow-x-auto no-scrollbar scroll-smooth cursor-grab active:cursor-grabbing snap-x snap-mandatory lg:snap-none" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {works.map((item) => (
              <a href={item.link || "#"} target="_blank" rel="noreferrer" key={item._id} className="min-w-[80vw] md:min-w-[350px] flex flex-col select-none snap-center md:snap-start group/card cursor-pointer">
                <div className="rounded-[2rem] overflow-hidden h-[380px] md:h-[400px] bg-slate-900/50 border border-white/10 shadow-2xl relative transition-all duration-500 group-hover/card:border-[#38BDF8]/30">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale opacity-80 group-hover/card:grayscale-0 group-hover/card:opacity-100 transition-all duration-1000 scale-100 group-hover/card:scale-105" draggable="false" />
                  <div className="absolute top-6 right-6 opacity-0 group-hover/card:opacity-100 transition-opacity bg-white/10 backdrop-blur-md p-3 rounded-full text-white"><ExternalLink size={16} /></div>
                </div>
                <div className="mt-5 px-1">
                  <p className="text-[#38BDF8] font-bold text-[9px] uppercase tracking-[0.3em] mb-1 opacity-80">{item.category || "Creative Design"}</p>
                  <h3 className="text-xl md:text-2xl font-black tracking-tighter uppercase italic text-white group-hover/card:text-[#38BDF8] transition-colors">{item.title}</h3>
                </div>
              </a>
            ))}
          </motion.div>
          <div className="absolute right-16 top-[-25px] text-[8px] font-black text-white/20 uppercase tracking-[0.4em] hidden md:block">Shift + Scroll to Explore →</div>
        </div>
      ) : (
        <div className="mx-8 md:mx-16 py-20 text-center border-2 border-dashed border-white/5 rounded-[2.5rem] bg-white/5 flex flex-col items-center justify-center">
          <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-[10px] italic">{loading ? "INITIALIZING CORE SYSTEMS..." : "ARCHIVING LATEST CASE STUDIES. REVEALING SOON. 🕊️"}</p>
        </div>
      )}
    </section>
  );
};

export default Portfolio;