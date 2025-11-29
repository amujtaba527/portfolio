'use client';

import React, { useState } from 'react';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import LoadingScreen from '@/components/LoadingScreen';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>
      
      {!isLoading && (
        <motion.div 
          className="min-h-screen bg-neo-bg text-neo-text font-sans selection:bg-neo-pink selection:text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Floating/Sticky Header */}
          <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: "circOut" }}
            className="sticky top-4 z-40 px-4 md:px-8"
          >
            <div className="max-w-7xl mx-auto bg-white border-3 border-black px-6 py-3 shadow-neo rounded-xl flex justify-between items-center relative">
              
              <div className="font-display font-black text-xl md:text-2xl uppercase tracking-tighter cursor-pointer flex items-center gap-1" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <span className="bg-neo-yellow border-2 border-black w-6 h-6 rounded-full inline-block"></span>
                AhmadMujtaba
              </div>
              
              {/* Desktop Menu */}
              <div className="hidden md:flex gap-6 font-mono font-bold text-sm items-center">
                <button onClick={() => scrollToSection('about')} className="hover:bg-neo-yellow hover:border-black border-b-2 border-transparent transition-all px-2">ABOUT</button>
                <button onClick={() => scrollToSection('services')} className="hover:bg-neo-purple hover:border-black border-b-2 border-transparent transition-all px-2">SERVICES</button>
                <button onClick={() => scrollToSection('projects')} className="hover:bg-neo-blue hover:border-black border-b-2 border-transparent transition-all px-2">WORK</button>
                <button onClick={() => scrollToSection('experience')} className="hover:bg-neo-green hover:border-black border-b-2 border-transparent transition-all px-2">XP</button>
                <button onClick={() => scrollToSection('contact')} className="bg-black text-white px-5 py-2 hover:bg-neo-pink hover:text-black transition-colors border-2 border-transparent hover:border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] rounded-lg">CONTACT</button>
              </div>

              {/* Mobile Menu Button */}
              <button 
                className="md:hidden font-mono font-bold text-sm border-2 border-black px-3 py-1 uppercase bg-neo-yellow shadow-neo-sm active:shadow-none active:translate-y-1 rounded-md"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? 'CLOSE' : 'MENU'}
              </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0, marginTop: 0 }}
                  animate={{ height: 'auto', opacity: 1, marginTop: 16 }}
                  exit={{ height: 0, opacity: 0, marginTop: 0 }}
                  className="md:hidden overflow-hidden"
                >
                  <div className="bg-white border-3 border-black shadow-neo rounded-xl p-4 flex flex-col gap-3 font-mono font-bold text-lg text-center">
                    <button onClick={() => scrollToSection('about')} className="py-3 bg-neo-bg border-2 border-black hover:bg-neo-yellow rounded-md shadow-neo-sm">ABOUT</button>
                    <button onClick={() => scrollToSection('services')} className="py-3 bg-neo-bg border-2 border-black hover:bg-neo-purple rounded-md shadow-neo-sm">SERVICES</button>
                    <button onClick={() => scrollToSection('projects')} className="py-3 bg-neo-bg border-2 border-black hover:bg-neo-blue rounded-md shadow-neo-sm">WORK</button>
                    <button onClick={() => scrollToSection('experience')} className="py-3 bg-neo-bg border-2 border-black hover:bg-neo-green rounded-md shadow-neo-sm">XP</button>
                    <button onClick={() => scrollToSection('contact')} className="bg-black text-white py-3 border-2 border-black active:bg-neo-pink active:text-black rounded-md shadow-neo-sm">CONTACT</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>

          <main className="mt-8">
            <Hero />
            <Marquee text="• Full Stack • Frontend • Backend • UI/UX • AI • DevOps •" className="bg-black text-white border-b-0" />
            <About />
            <Services />
            <Marquee text="• React • Nextjs • Node.js • Python • FASTAPI • LangChain • Docker • GIT • SQL • MongoDB •" direction="right" className="bg-neo-pink text-black border-t-4" />
            <Projects />
            <Experience />
            <Contact />
          </main>

          <Footer />
          <ChatWidget />
        </motion.div>
      )}
    </>
  );
};

export default App;