import React from 'react';
import Navigation from '../components/Navigation';
import Sidebar from '../components/Sidebar';
import { CustomCursor, GlobalParticleBackground } from '../components/Effects'; 
import Hero from '../sections/Hero';
import WhyUs from '../sections/WhyUs';
import Centerpiece from '../sections/Centerpiece';
import Services from '../sections/Services';
import Process from '../sections/Process';
import Portfolio from '../sections/Portfolio';
import Testimonial from '../sections/Testimonial';
import Contact from '../sections/Contact';
import Footer from '../components/Footer';

const Home = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = el.offsetTop;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen font-sans bg-[#F8FAFC] selection:bg-[#818CF8] selection:text-white overflow-x-hidden">
      <CustomCursor />
      <GlobalParticleBackground />

      <Navigation scrollTo={scrollTo} />
      <Sidebar scrollTo={scrollTo} />
      
      <main className="relative z-10 flex flex-col w-full">
        <Hero scrollTo={scrollTo} />
        <WhyUs />
        <Centerpiece />
        <Services />
        <Process />
        <Portfolio />
        <Testimonial />
        <Contact />
        <Footer scrollTo={scrollTo} />
      </main>
    </div>
  );
};

export default Home;