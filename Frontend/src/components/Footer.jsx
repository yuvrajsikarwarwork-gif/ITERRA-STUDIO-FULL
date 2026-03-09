import React, { useState, useEffect } from 'react';
import { Sparkles, Linkedin, Twitter, Instagram, Mail, Phone } from 'lucide-react';

const Footer = ({ scrollTo }) => {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    // Updated to live backend URL
    fetch('https://iterra-backend-v1.onrender.com/api/admin/settings')
      .then(res => res.json())
      .then(data => { if (data.success && data.data) setSettings(data.data); })
      .catch(err => console.error("Footer fetch error:", err));
  }, []);

  return (
    <footer className="border-t border-white/5 pt-16 md:pt-32 pb-12 px-6 z-10 relative bg-[#0B1120] text-white">
      <div className="container mx-auto lg:px-24 flex flex-col">
        <div className="flex flex-col lg:grid lg:grid-cols-4 gap-12 md:gap-16 mb-16">
          <div className="col-span-1 lg:col-span-2 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="text-2xl font-black tracking-tighter mb-4 flex items-center justify-center md:justify-start gap-2 text-white cursor-pointer" onClick={() => scrollTo('hero')}>
              <Sparkles className="fill-white" size={24}/> ITERRA
            </div>
            <p className="text-slate-400 text-xs md:text-lg max-w-sm mb-6 leading-relaxed font-medium">
              {settings?.companyQuote || "Helping startups build stable, scalable digital products without unnecessary technical debt."}
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              {settings?.linkedin && <a href={settings.linkedin} target="_blank" rel="noreferrer" className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-[#38BDF8] transition-all"><Linkedin size={18} /></a>}
              {settings?.twitter && <a href={settings.twitter} target="_blank" rel="noreferrer" className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-[#38BDF8] transition-all"><Twitter size={18} /></a>}
              {settings?.instagram && <a href={settings.instagram} target="_blank" rel="noreferrer" className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-[#38BDF8] transition-all"><Instagram size={18} /></a>}
            </div>
          </div>
          <div className="text-center md:text-left">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px] opacity-50">Navigation</h4>
            <ul className="space-y-3 text-slate-300 text-xs md:text-sm font-medium">
              <li><button onClick={() => scrollTo('hero')} className="hover:text-[#38BDF8] transition-colors">Home</button></li>
              <li><button onClick={() => scrollTo('services')} className="hover:text-[#38BDF8] transition-colors">Capabilities</button></li>
              <li><button onClick={() => scrollTo('work')} className="hover:text-[#38BDF8] transition-colors">Selected Work</button></li>
            </ul>
          </div>
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px] opacity-50">Contact</h4>
            <ul className="space-y-4">
              {settings?.contactEmail && <li className="flex items-center justify-center md:justify-start gap-3 text-slate-300 text-xs md:text-sm"><Mail size={16} className="text-[#38BDF8]"/><a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a></li>}
              {settings?.contactPhone && <li className="flex items-center justify-center md:justify-start gap-3 text-slate-300 text-xs md:text-sm"><Phone size={16} className="text-[#38BDF8]"/><a href={`tel:${settings.contactPhone}`}>{settings.contactPhone}</a></li>}
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col items-center justify-center text-center gap-6">
          <p className="text-[8px] md:text-[9px] font-bold tracking-[0.3em] text-slate-500 uppercase">&copy; {new Date().getFullYear()} ITERRA STUDIO. BUILT WITH CLARITY.</p>
          <div className="flex gap-6 text-[8px] md:text-[9px] font-bold tracking-[0.3em] text-slate-500 uppercase">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;