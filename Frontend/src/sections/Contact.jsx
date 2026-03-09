import React, { useState } from 'react';
import { ChevronRight, Loader2, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, msg: '', type: 'success' });
  const [formData, setFormData] = useState({
    name: '', contactMethod: 'Email', contactValue: '', vision: '',
    budget: '$10k - $25k', customBudgetMin: '', customBudgetMax: '', customBudgetCurrency: '$',
    timeline: '1 - 2 Months', customTimelineFrom: '', customTimelineTo: '', customTimelineUnit: 'Weeks'
  });

  const notify = (msg, type = 'success') => {
    setNotification({ show: true, msg, type });
    setTimeout(() => setNotification({ show: false, msg: '', type: 'success' }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.vision || !formData.contactValue) return notify("Please fill all the required fields.", "error");
    setLoading(true);
    let finalBudget = formData.budget === 'Custom' ? `${formData.customBudgetCurrency}${formData.customBudgetMin} - ${formData.customBudgetCurrency}${formData.customBudgetMax}` : formData.budget;
    let finalTimeline = formData.timeline === 'Custom' ? `${formData.customTimelineFrom}-${formData.customTimelineTo} ${formData.customTimelineUnit}` : formData.timeline;
    const payload = { name: formData.name, email: formData.contactMethod === 'Email' ? formData.contactValue : '', phone: formData.contactMethod === 'Phone' ? formData.contactValue : '', vision: formData.vision, budget: finalBudget, timeline: finalTimeline };
    try {

const response = await fetch('https://iterra-backend-v1.onrender.com/api/contact', { 
  method: 'POST', 
  headers: { 'Content-Type': 'application/json' }, 
  body: JSON.stringify(payload) 
});
      const data = await response.json();
      if (data.success) {
        notify("Success! We've received your vision.", "success");
        setFormData({ name: '', contactMethod: 'Email', contactValue: '', vision: '', budget: '$10k - $25k', customBudgetMin: '', customBudgetMax: '', customBudgetCurrency: '$', timeline: '1 - 2 Months', customTimelineFrom: '', customTimelineTo: '', customTimelineUnit: 'Weeks' });
      } else notify(data.message || "Something went wrong.", "error");
    } catch (err) { notify("Network issue. Check your connection.", "error"); } finally { setLoading(false); }
  };

  return (
    <section id="contact" className="py-12 md:py-20 relative flex flex-col items-center bg-transparent px-4 z-10">
      <AnimatePresence>
        {notification.show && (
            <motion.div initial={{ opacity: 0, y: 50, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className={`fixed bottom-10 z-[200] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border-l-4 ${notification.type === 'success' ? 'bg-white border-green-500 text-slate-900' : 'bg-white border-red-500 text-slate-900'}`}>
                {notification.type === 'success' ? <CheckCircle2 className="text-green-500" size={20}/> : <AlertCircle className="text-red-500" size={20}/>}
                <p className="text-[11px] font-black uppercase tracking-widest">{notification.msg}</p>
            </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto max-w-2xl text-center mb-8 md:mb-10">
        <div className="flex items-center justify-center gap-2 mb-2"><Sparkles size={14} className="text-[#38BDF8]" /><h2 className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#38BDF8]">Start Conversation</h2></div>
        <p className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight">Let's build something clear.</p>
      </div>

      <div className="container mx-auto max-w-3xl w-full">
        <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] p-6 md:p-12 shadow-sm border border-slate-100">
          <div className="space-y-6 md:space-y-10">
            <div className="group"><label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1 block group-focus-within:text-sky-500 transition-colors">Client Name</label><input type="text" value={formData.name} className="w-full bg-transparent border-b border-slate-200 text-lg md:text-xl py-2 focus:outline-none focus:border-slate-900 text-slate-900 font-medium transition-all" placeholder="Who are we speaking with?" onChange={(e) => setFormData({...formData, name: e.target.value})} disabled={loading}/></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="group relative"><label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1 block">Preferred Path</label><select className="w-full bg-transparent border-b border-slate-200 text-base py-2 focus:outline-none text-slate-900 appearance-none font-bold" value={formData.contactMethod} onChange={(e) => setFormData({...formData, contactMethod: e.target.value, contactValue: ''})}><option value="Email">Email Address</option><option value="Phone">Phone Number</option></select><ChevronRight className="absolute right-0 bottom-3 rotate-90 text-slate-300 pointer-events-none" size={16} /></div>
              <div className="md:col-span-2 group"><label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1 block">Reach You At</label><input type={formData.contactMethod === 'Email' ? 'email' : 'tel'} className="w-full bg-transparent border-b border-slate-200 text-lg md:text-xl py-2 focus:outline-none focus:border-slate-900 text-slate-900 font-medium transition-all" placeholder={formData.contactMethod === 'Email' ? 'hello@company.com' : '+91...'} value={formData.contactValue} onChange={(e) => setFormData({...formData, contactValue: e.target.value})} /></div>
            </div>
            <div className="group"><label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1 block">Project Vision</label><textarea rows="1" value={formData.vision} className="w-full bg-transparent border-b border-slate-200 text-lg md:text-xl py-2 focus:outline-none focus:border-slate-900 text-slate-900 resize-none font-medium transition-all" placeholder="Tell us what we're building..." onChange={(e) => setFormData({...formData, vision: e.target.value})} /></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
              <div className="group relative"><label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Anticipated Budget</label><select className="w-full bg-transparent border-b border-slate-200 text-base py-2 focus:outline-none text-slate-900 appearance-none font-bold mb-3" value={formData.budget} onChange={(e) => setFormData({...formData, budget: e.target.value})}><option>$10k - $25k</option><option>$25k - $50k</option><option>$50k+</option><option value="Custom">Specific Range</option></select><ChevronRight className="absolute right-0 top-8 rotate-90 text-slate-300 pointer-events-none" size={16} /><AnimatePresence>{formData.budget === 'Custom' && (<motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex items-center gap-2 overflow-hidden"><select className="bg-slate-50 border border-slate-100 rounded-lg py-2 px-1 text-xs font-bold" value={formData.customBudgetCurrency} onChange={(e) => setFormData({...formData, customBudgetCurrency: e.target.value})}><option value="$">$</option><option value="₹">₹</option><option value="€">€</option><option value="£">£</option></select><input type="number" placeholder="Min" className="w-full bg-slate-50 border rounded-lg py-2 px-3 text-xs font-bold" onChange={(e) => setFormData({...formData, customBudgetMin: e.target.value})} value={formData.customBudgetMin} /><span className="text-slate-300">—</span><input type="number" placeholder="Max" className="w-full bg-slate-50 border rounded-lg py-2 px-3 text-xs font-bold" onChange={(e) => setFormData({...formData, customBudgetMax: e.target.value})} value={formData.customBudgetMax} /></motion.div>)}</AnimatePresence></div>
              <div className="group relative"><label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Desired Timeline</label><select className="w-full bg-transparent border-b border-slate-200 text-base py-2 focus:outline-none text-slate-900 appearance-none font-bold mb-3" value={formData.timeline} onChange={(e) => setFormData({...formData, timeline: e.target.value})}><option>1 - 2 Months</option><option>3 - 6 Months</option><option value="Custom">Custom Speed</option></select><ChevronRight className="absolute right-0 top-8 rotate-90 text-slate-300 pointer-events-none" size={16} /><AnimatePresence>{formData.timeline === 'Custom' && (<motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex items-center gap-2 overflow-hidden"><input type="number" placeholder="From" className="w-1/4 bg-slate-50 border rounded-lg py-2 px-2 text-xs font-bold text-center" onChange={(e) => setFormData({...formData, customTimelineFrom: e.target.value})} value={formData.customTimelineFrom} /><input type="number" placeholder="To" className="w-1/4 bg-slate-50 border rounded-lg py-2 px-2 text-xs font-bold text-center" onChange={(e) => setFormData({...formData, customTimelineTo: e.target.value})} value={formData.customTimelineTo} /><select className="w-2/4 bg-slate-50 border rounded-lg py-2 px-2 text-xs font-bold" value={formData.customTimelineUnit} onChange={(e) => setFormData({...formData, customTimelineUnit: e.target.value})}><option>Weeks</option><option>Months</option></select></motion.div>)}</AnimatePresence></div>
            </div>
            <button type="submit" disabled={loading} className={`w-full py-5 rounded-xl font-black uppercase tracking-[0.2em] text-[10px] md:text-xs transition-all shadow-lg flex items-center justify-center gap-3 ${loading ? 'bg-slate-100 text-slate-400' : 'bg-slate-900 text-white hover:bg-sky-500'}`}>{loading ? <>Processing <Loader2 size={14} className="animate-spin" /></> : <>Initialize Project <ChevronRight size={14} /></>}</button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;