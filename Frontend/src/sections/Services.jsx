import React, { useState } from 'react';
import { PenTool, Code, Shield, RefreshCw, ArrowRight, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SERVICES = [
  { 
    id: 'design', 
    title: 'Product & UX Design', 
    desc: 'Blueprint for Success.', 
    longDesc: 'We architect complex systems from UX discovery to high-fidelity prototypes, ensuring every interaction feels intuitive and purposeful.', 
    icon: PenTool, 
    color: '#38BDF8', 
    tone: 'rgba(56, 189, 248, 0.05)'
  },
  { 
    id: 'dev', 
    title: 'Web & App Development', 
    desc: 'Scalable Engineering.', 
    longDesc: 'Fault-tolerant architecture built on modern stacks like Next.js and Node.js. We engineer platforms that handle growth effortlessly.', 
    icon: Code, 
    color: '#818CF8', 
    tone: 'rgba(129, 140, 248, 0.05)'
  },
  { 
    id: 'sustain', 
    title: 'Platform Maintenance', 
    desc: 'Long-Term Stability.', 
    longDesc: 'We manage security patches, infrastructure scaling, and performance tuning so your business stays online and secure 24/7.', 
    icon: Shield, 
    color: '#34D399', 
    tone: 'rgba(52, 211, 153, 0.05)'
  },
  { 
    id: 'evolve', 
    title: 'Continuous Improvement', 
    desc: 'Data-Driven Evolution.', 
    longDesc: 'We use analytics and user feedback to iterate, refine, and introduce new capabilities that maximize conversion rates.', 
    icon: RefreshCw, 
    color: '#F472B6', 
    tone: 'rgba(244, 114, 182, 0.05)'
  }
];

const Services = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="py-16 md:py-24 relative bg-transparent z-10 overflow-hidden">
      <div className="w-[95%] max-w-[1200px] mx-auto">
        <div className="px-6 mb-10 md:mb-16 md:text-center lg:text-left">
          <h2 className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-[#818CF8] mb-2">Capabilities</h2>
          <p className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight">What we do best.</p>
        </div>

        <div className="w-full flex flex-col lg:flex-row bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden">
          <div className="lg:w-5/12 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-100 p-4 md:p-8 gap-3 bg-white">
            {SERVICES.map((s, i) => (
              <div key={i} className="flex flex-col">
                <button 
                  onMouseEnter={() => setActive(i)} 
                  onClick={() => setActive(active === i ? null : i)} 
                  type="button"
                  className={`w-full text-left px-6 py-6 rounded-2xl transition-all duration-300 relative group overflow-hidden ${active === i ? 'bg-slate-50 shadow-inner' : 'hover:bg-slate-50/50'}`}
                >
                  {active === i && <motion.div layoutId="activeServiceBg" className="absolute inset-0 bg-slate-100/50 z-0 rounded-2xl" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <h4 className={`text-lg md:text-xl font-black uppercase tracking-tighter transition-colors duration-300 ${active === i ? 'text-slate-900' : 'text-slate-400 group-hover:text-slate-600'}`}>{s.title}</h4>
                      <p className={`text-[10px] uppercase tracking-widest font-black mt-1 transition-colors duration-300 ${active === i ? 'text-sky-500' : 'text-slate-300'}`}>{s.desc}</p>
                    </div>
                    <ChevronRight className={`transition-all duration-500 ${active === i ? 'opacity-100 rotate-90 lg:rotate-0 text-sky-500' : 'opacity-0 -translate-x-4 text-slate-300'}`} size={20} />
                  </div>
                </button>

                {/* MOBILE INLINE ACCORDION */}
                <AnimatePresence>
                  {active === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden bg-slate-50/50 px-6">
                      <div className="py-8 space-y-6">
                         <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg bg-white" style={{ color: s.color }}>{React.createElement(s.icon, { size: 24, strokeWidth: 2.5 })}</div>
                         <h3 className="text-2xl font-black text-slate-900 tracking-tighter leading-tight">{s.desc}</h3>
                         <p className="text-sm text-slate-600 leading-relaxed font-medium">{s.longDesc}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="lg:w-7/12 hidden lg:flex relative items-center p-8 md:p-20 transition-colors duration-1000 min-h-[400px]" style={{ backgroundColor: SERVICES[active]?.tone }}>
            <AnimatePresence mode="wait">
              {active !== null && (
                <motion.div key={active} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease: "circOut" }} className="w-full">
                  <div className="w-16 h-16 rounded-[1.25rem] flex items-center justify-center mb-10 shadow-xl bg-white" style={{ color: SERVICES[active].color }}>{React.createElement(SERVICES[active].icon, { size: 32, strokeWidth: 2.5 })}</div>
                  <h3 className="text-5xl font-black mb-6 text-slate-900 tracking-tighter leading-[1.1]">{SERVICES[active].desc}</h3>
                  <p className="text-lg text-slate-600 leading-relaxed font-medium max-w-lg">{SERVICES[active].longDesc}</p>
                  <div className="mt-12 flex items-center gap-4 cursor-pointer group w-fit">
                    <div className="h-px w-8 transition-all duration-500 group-hover:w-16" style={{ backgroundColor: SERVICES[active].color }} />
                    <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-900 group-hover:text-sky-600 transition-colors">Explore Our Workflow</span>
                    <ArrowRight size={14} className="text-slate-400 group-hover:text-sky-500 group-hover:translate-x-2 transition-all" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-slate-100"><motion.div className="w-full" style={{ backgroundColor: SERVICES[active]?.color }} initial={{ height: "0%" }} animate={{ height: "100%" }} transition={{ duration: 1 }} /></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;