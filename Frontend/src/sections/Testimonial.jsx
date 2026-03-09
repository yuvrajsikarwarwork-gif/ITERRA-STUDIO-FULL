import React, { useState, useEffect, useRef } from 'react';
import { Quote, User, Linkedin, Users, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonial = () => {
  const [teamQuotes, setTeamQuotes] = useState([]);
  const [clientTestimonials, setClientTestimonials] = useState([]);
  const [index, setIndex] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [qRes, fRes] = await Promise.all([
        fetch('https://iterra-backend-v1.onrender.com/api/admin/all-quotes'), 
        fetch('https://iterra-backend-v1.onrender.com/api/admin/all-feedback')
        ]);
        const qData = await qRes.json(); 
        const fData = await fRes.json();
        if (qData.success) setTeamQuotes(qData.data);
        if (fData.success) setClientTestimonials(fData.data);
      } catch (e) { console.error("Offline"); }
    };
    fetchData();
  }, []);

  // Mindset Auto-Slider
  useEffect(() => {
    if (teamQuotes.length > 1) {
      const timer = setInterval(() => setIndex(i => (i + 1) % teamQuotes.length), 5000);
      return () => clearInterval(timer);
    }
  }, [teamQuotes]);

  // Partners Feedback Auto-Slider Logic
  useEffect(() => {
    if (clientTestimonials.length > 3) {
      const scrollTimer = setInterval(() => {
        if (scrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
          if (scrollLeft + clientWidth >= scrollWidth) {
            scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            // Scroll by one card width approximately
            scrollRef.current.scrollBy({ left: window.innerWidth < 768 ? window.innerWidth * 0.85 : 400, behavior: 'smooth' });
          }
        }
      }, 4000);
      return () => clearInterval(scrollTimer);
    }
  }, [clientTestimonials]);

  return (
    <section id="testimonials" className="py-20 md:py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* MINDSET SECTION */}
        <div className="mb-24 md:mb-32 text-center min-h-[250px] flex flex-col justify-center">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#818CF8] mb-12 flex items-center justify-center gap-2">
            <Users size={14} /> Iterra Mindset
          </h2>
          {teamQuotes.length > 0 ? (
            <AnimatePresence mode="wait">
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }}
              >
                <h2 className="text-2xl md:text-5xl font-black tracking-tighter italic leading-tight text-slate-900 mb-8 max-w-5xl mx-auto">
                    "{teamQuotes[index].text}"
                </h2>
                <div className="inline-flex items-center gap-3 bg-white px-6 py-2.5 rounded-full shadow-sm border border-slate-100">
                  <div className="w-8 h-8 rounded-full bg-[#818CF8] flex items-center justify-center text-white font-black text-[10px]">IT</div>
                  <span className="font-bold uppercase tracking-tighter text-slate-900 text-xs">{teamQuotes[index].author}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          ) : <p className="text-slate-300 italic uppercase tracking-widest text-[10px]">Thinking in progress. 🏗️</p>}
        </div>

        {/* PARTNERS FEEDBACK SECTION */}
        <div>
          <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#38BDF8] mb-12">Partners Feedback</h2>
          {clientTestimonials.length > 0 ? (
            <div 
              ref={scrollRef} 
              className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-10"
            >
              {clientTestimonials.map((t) => (
                <div 
                  key={t._id} 
                  className="min-w-[85vw] md:min-w-0 bg-white p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] shadow-xl border border-slate-100 relative group flex flex-col justify-between snap-center transition-all hover:-translate-y-1"
                >
                  {/* Fixed Namespace Error: Removed md:size and used simple logic */}
                  <Quote 
                    className="absolute top-8 right-8 text-slate-50 group-hover:text-sky-50 transition-colors" 
                    size={window.innerWidth < 768 ? 50 : 60} 
                  />
                  <p className="text-base md:text-lg font-bold italic text-slate-800 leading-relaxed mb-8 relative z-10">"{t.feedback}"</p>
                  
                  <div className="flex items-center justify-between border-t border-slate-50 pt-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-xs shadow-inner">U</div>
                      <div>
                        <div className="flex items-center gap-2">
                           <h4 className="font-black uppercase tracking-tighter text-slate-900 text-sm">{t.clientName}</h4>
                           {t.clientLink && (
                             <a href={t.clientLink} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-sky-500">
                               <Linkedin size={12}/>
                             </a>
                           )}
                        </div>
                        <p className="text-[8px] uppercase tracking-widest text-sky-50 font-black mt-1 bg-sky-500 px-2 py-0.5 rounded-full inline-block">
                            {t.associatedProject || "Collaborator"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="w-full py-16 border-2 border-dashed border-slate-200 rounded-[3rem] text-center text-slate-300 font-bold uppercase tracking-widest text-[10px]">Feedback coming soon. 🕊️</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;