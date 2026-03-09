import React, { useState } from 'react';
import { Search, Layout, Code, Shield, Activity, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PROCESS_STEPS = [
  { 
    id: 'hero', 
    title: 'Discover', 
    icon: Search, 
    desc: 'Understand objectives and constraints.',
    points: [
      'Analyze core problems and business goals.',
      'Identify user needs and technical limits.',
      'Define clear scope and success criteria.'
    ]
  },
  { 
    id: 'why-us', 
    title: 'Design', 
    icon: Layout, 
    desc: 'Craft structured foundations.',
    points: [
      'Define scalable system architecture.',
      'Map intuitive user experience (UX) flows.',
      'Establish a workable, technical framework.'
    ]
  },
  { 
    id: 'services', 
    title: 'Develop', 
    icon: Code, 
    desc: 'Build maintainable architecture.',
    points: [
      'Write clean, maintainable, scalable code.',
      'Integrate required features seamlessly.',
      'Perform rigorous multi-environment testing.'
    ]
  },
  { 
    id: 'work', 
    title: 'Sustain', 
    icon: Shield, 
    desc: 'Ensure operational reliability.',
    points: [
      'Monitor system health and performance.',
      'Resolve issues and apply security updates.',
      'Ensure reliability and data integrity.'
    ]
  },
  { 
    id: 'contact', 
    title: 'Improve', 
    icon: Activity, 
    desc: 'Refine based on data.',
    points: [
      'Analyze usage data and performance metrics.',
      'Incorporate user feedback for growth.',
      'Introduce new features and optimizations.'
    ]
  },
];

const Process = () => {
  const [activeIdx, setActiveIdx] = useState(null);

  return (
    <section id="process" className="py-16 md:py-24 bg-transparent relative z-10 w-full -mt-20">
      <div className="container mx-auto px-6 lg:px-24 md:text-center">
        <h2 className="text-[10px] md:text-sm font-bold uppercase tracking-[0.3em] text-[#818CF8] mb-10 md:mb-16">Our Process</h2>
        
        <div className="flex flex-col md:flex-row md:flex-wrap justify-start md:justify-center gap-6 md:gap-16 lg:gap-20 mt-10">
          {PROCESS_STEPS.map((step, idx) => (
            <div 
              key={idx} 
              className="relative flex flex-col w-full md:w-40 cursor-pointer group"
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
            >
              {/* Visible Header Row / Column */}
              <div className="flex flex-row md:flex-col items-center md:items-center w-full gap-4 md:gap-0">
                
                {/* ICON WRAPPER - MADE RELATIVE TO ANCHOR THE POPUP HERE */}
                <div className="relative">
                  <div className={`w-12 h-12 shrink-0 md:w-20 md:h-20 rounded-full border flex items-center justify-center md:mb-6 transition-all duration-300 shadow-lg bg-white ${activeIdx === idx ? 'border-sky-400 scale-110' : 'border-slate-200 group-hover:border-sky-400'}`}>
                    <step.icon size={20} className={`md:w-[26px] md:h-[26px] transition-colors ${activeIdx === idx ? 'text-sky-500' : 'text-[#818CF8] group-hover:text-sky-500'}`} />
                  </div>

                  {/* DESKTOP ONLY: Floating Tooltip Anchored exactly ABOVE the icon */}
                  <AnimatePresence>
                    {activeIdx === idx && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="hidden md:block absolute bottom-[calc(100%+16px)] left-1/2 -translate-x-1/2 w-64 bg-slate-900 p-5 rounded-2xl shadow-2xl z-[150] text-left pointer-events-none"
                      >
                        {/* Downward Pointing Arrow targeting the Icon */}
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-900 rotate-45 rounded-sm" />
                        
                        <h5 className="font-black text-sky-400 uppercase tracking-widest mb-3 text-[10px] border-b border-slate-800 pb-2">
                          {step.title} Phase
                        </h5>
                        <ul className="space-y-3">
                          {step.points.map((pt, i) => (
                            <li key={i} className="flex items-start gap-2 text-slate-300">
                              <div className="w-1 h-1 rounded-full bg-sky-500 mt-1.5 shrink-0" />
                              <p className="text-[11px] font-medium leading-snug">{pt}</p>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex flex-col text-left md:text-center flex-1 md:flex-none">
                  <h4 className="font-bold text-slate-900 text-sm md:text-base mb-1 md:mb-2">{idx + 1}. {step.title}</h4>
                  <p className="text-[9px] md:text-[10px] text-slate-500 leading-tight uppercase tracking-widest md:px-2 font-medium">{step.desc}</p>
                </div>
              </div>

              {/* MOBILE ONLY: Inline Accordion Expansion */}
              <AnimatePresence>
                {activeIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="md:hidden overflow-hidden ml-[64px] mt-3" 
                  >
                    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-2">
                      {step.points.map((pt, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <ChevronRight size={12} className="text-sky-500 shrink-0 mt-0.5" />
                          <p className="text-[11px] text-slate-600 font-medium leading-relaxed">{pt}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;