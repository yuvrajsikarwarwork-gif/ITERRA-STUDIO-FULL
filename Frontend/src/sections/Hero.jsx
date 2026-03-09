import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const ArtisticInkCloud = () => {
  return (
    <div className="relative w-full h-[40vh] md:h-[500px] flex items-center justify-center pointer-events-none">
      {/* Background Animated Gradient Orb */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }} 
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} 
        className="absolute w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full blur-[90px] opacity-40 mix-blend-screen" 
        style={{ background: 'linear-gradient(to right, #8100FF, #00CFFF)' }} 
      />

      {/* Morphing Frosted Glass Shape */}
      <motion.div 
        animate={{ 
          borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "60% 40% 30% 70% / 50% 60% 40% 50%", "40% 60% 70% 30% / 40% 50% 60% 50%"], 
          rotate: [0, -15, 0] 
        }} 
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} 
        className="absolute w-[180px] h-[180px] md:w-[350px] md:h-[350px] backdrop-blur-3xl border border-white/10 shadow-[0_0_50px_rgba(0,207,255,0.15)]" 
        style={{ background: 'linear-gradient(135deg, rgba(0, 207, 255, 0.05), rgba(2, 6, 23, 0.8))' }} 
      />

      {/* SVG Ribbon Path Animation - Auto Pop-in/out Continuous Motion */}
      <div className="absolute inset-0 flex items-center justify-center opacity-90 z-10">
        <svg viewBox="0 0 200 200" className="w-[240px] h-[240px] md:w-[450px] md:h-[450px] stroke-[#00CFFF] fill-none" strokeWidth="1">
          <motion.path 
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: [0, 1, 1, 0], 
              opacity: [0, 1, 1, 0] 
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut",
              times: [0, 0.4, 0.6, 1] 
            }}
            d="M 60,110 C 50,90 70,70 90,80 C 100,50 140,50 150,80 C 170,70 190,100 170,120 C 180,140 150,170 120,150 C 100,180 50,170 50,140 C 30,140 30,110 60,110 Z" 
            style={{ filter: "drop-shadow(0px 0px 4px rgba(0,207,255,0.5))" }}
          />
        </svg>
      </div>

      <motion.div 
        animate={{ y: [-5, 5, -5] }} 
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} 
        className="absolute z-20 flex flex-col items-center opacity-90"
      >
        <Sparkles size={24} className="text-white mb-2 md:w-[30px] md:h-[30px]"/>
        <span className="text-[10px] md:text-xs tracking-[0.5em] font-black text-white">ITERRA</span>
      </motion.div>

      {/* Tagline below the animation */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute -bottom-4 md:bottom-0 z-40 flex justify-center w-full"
      >
        <span className="text-[9px] md:text-[11px] tracking-[0.4em] font-bold text-gray-400 uppercase border-b border-gray-600 pb-1">
          Clarity Through Iterations
        </span>
      </motion.div>
    </div>
  );
};

const Hero = ({ scrollTo }) => (
  <section id="hero" className="relative w-full h-[100dvh] flex items-center z-10 bg-[#020617] overflow-hidden">
    <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-7xl w-full relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center h-full">
        
        {/* Left Side: Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 1 }} 
          className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1 z-20"
        >
          {/* Tagline Badge */}
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-4 lg:mb-6 shadow-sm backdrop-blur-sm">
            <Sparkles size={10} className="text-[#00CFFF]" />
            <span className="text-[9px] md:text-[10px] font-semibold uppercase tracking-wide text-gray-300">System Evolution</span>
          </div>

          {/* Typography Heading */}
          <h1 className="text-[2.2rem] sm:text-4xl md:text-5xl lg:text-[4.8rem] font-black leading-[1.05] tracking-tight mb-4 lg:mb-6 select-none text-white">
            <span className="block text-transparent stroke-text mb-1" style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.7)' }}>DESIGN WITH</span>
            <span className="block text-transparent stroke-text mb-1" style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.7)' }}>CLARITY.</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-[#00CFFF] via-[#4A00E0] to-[#8100FF] mt-1 pb-1 lg:pb-2">
              BUILD WITH PRECISION.
            </span>
          </h1>

          <p className="text-xs md:text-sm lg:text-base font-medium text-gray-400 mb-6 lg:mb-8 leading-relaxed max-w-lg">
            We design and build digital systems that work smoothly and grow with your business.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 lg:gap-4 w-full sm:w-auto">
            <button 
              onClick={() => scrollTo('contact')} 
              className="w-full sm:w-auto px-8 lg:px-10 py-3.5 bg-white text-[#020617] font-bold text-[10px] lg:text-[11px] uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:bg-gray-200 transition-all active:scale-95"
            >
              Start a Conversation
            </button>
            <button 
              onClick={() => scrollTo('work')} 
              className="w-full sm:w-auto px-8 lg:px-10 py-3.5 border border-white/20 text-white font-bold text-[10px] lg:text-[11px] uppercase tracking-widest rounded-full hover:bg-white/10 transition-all active:scale-95"
            >
              Explore Our Work
            </button>
          </div>
        </motion.div>

        {/* Right Side: Visual Asset */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, x: 30 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 1.2, delay: 0.2 }} 
          className="lg:col-span-5 relative z-10 flex items-center justify-center lg:justify-end order-1 lg:order-2"
        >
          <div className="w-full scale-100 lg:scale-110 translate-x-0 lg:translate-x-4">
            <ArtisticInkCloud />
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Hero;