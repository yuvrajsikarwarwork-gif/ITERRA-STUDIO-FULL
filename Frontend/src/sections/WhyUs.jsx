import React from 'react';
import { Sparkles, Layout, Code, Shield } from 'lucide-react';

const WHY_US = [
  { title: 'Design-Led Engineering', icon: Sparkles, desc: 'Strong products begin with structured thinking — not just code.' },
  { title: 'Flexible Engagement', icon: Layout, desc: 'Adaptable engagement models without forced rebuilds or rigid contracts.' },
  { title: 'Clear Documentation', icon: Code, desc: 'Transparency in every design decision, architecture choice, and technical implementation.' },
  { title: 'Long-Term Stability', icon: Shield, desc: 'Practical, sustainable engineering decisions that reduce technical debt.' },
];

const WhyUs = () => (
  <section id="why-us" className="py-16 md:py-24 relative z-10 w-full bg-transparent">
    <div className="container mx-auto px-6 lg:px-24">
      <h2 className="text-[10px] md:text-sm font-bold uppercase tracking-[0.2em] text-[#38BDF8] mb-2">Why Iterra</h2>
      <h3 className="text-2xl md:text-4xl font-black mb-8 md:mb-16 text-slate-900 tracking-tighter">Capabilities</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6">
        {WHY_US.map((item, i) => (
          <div key={i} className="p-6 md:p-8 rounded-[2rem] bg-white border border-slate-200 shadow-xl hover:border-[#38BDF8]/50 hover:shadow-[0_20px_50px_rgba(56,189,248,0.1)] hover:-translate-y-1 transition-all duration-500 group">
             <item.icon className="mb-4 md:mb-6 text-[#818CF8] group-hover:text-[#38BDF8] transition-colors" size={28} />
             <h4 className="font-bold text-base md:text-lg mb-2 md:mb-3 text-slate-900">{item.title}</h4>
             <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyUs;