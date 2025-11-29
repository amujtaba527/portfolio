import React from 'react';
import Button from './Button';
import { motion, Variants } from 'framer-motion';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 50, opacity: 0, rotate: 5 },
    visible: { 
      y: 0, 
      opacity: 1, 
      rotate: 0,
      transition: { type: "spring", stiffness: 120, damping: 15 }
    },
  };

  return (
    <section className="min-h-[90vh] md:min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-6 pt-20 pb-12 bg-neo-bg">
      
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '30px 30px' }}>
      </div>
      
      <motion.div 
        className="absolute top-24 left-10 md:left-20 w-16 h-16 md:w-24 md:h-24 bg-neo-pink rounded-full border-3 border-black z-0"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: 'spring' }}
      ></motion.div>
      
      <motion.div 
        className="absolute bottom-32 right-10 md:right-32 w-20 h-20 md:w-32 md:h-32 bg-neo-blue border-3 border-black transform rotate-12 z-0"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.7, type: 'spring' }}
      ></motion.div>

      <motion.div 
        className="z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6 relative">
          <div className="bg-neo-yellow text-black px-6 py-2 border-3 border-black shadow-neo font-mono font-bold text-sm md:text-base tracking-widest transform -rotate-3 hover:rotate-0 transition-transform">
            AVAILABLE FOR HIRE
          </div>
        </motion.div>
        
        <motion.h1 
          className="text-6xl sm:text-7xl md:text-9xl font-display font-black uppercase leading-[0.9] tracking-tight mb-8 break-words text-black drop-shadow-none"
          variants={itemVariants}
        >
          AHMAD <br/> 
          <span className="relative inline-block text-neo-white text-stroke-2">
            MUJTABA
             <svg className="absolute -z-10 w-full h-[0.6em] bottom-[0.1em] left-0 text-neo-purple" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0 50 Q 50 100 100 50" stroke="currentColor" strokeWidth="80" fill="none" />
             </svg>
          </span>
        </motion.h1>

        <motion.p 
          className="text-lg md:text-2xl font-mono font-bold mb-10 max-w-3xl leading-relaxed bg-white border-3 border-black p-4 shadow-neo transform rotate-1"
          variants={itemVariants}
        >
          Full Stack Developer. <br/>
          I know a <span className="bg-neo-green px-1">little bit of everything</span>.
          <br/>From Pixel Perfect UI to Scalable Backend.
        </motion.p>

        <motion.div className="flex flex-col sm:flex-row gap-6 w-full justify-center" variants={itemVariants}>
          <Button onClick={scrollToContact} variant="primary" className="w-full sm:w-auto text-xl">
            Start Project
          </Button>
          <Button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} variant="outline" className="w-full sm:w-auto text-xl">
            View Work
          </Button>
        </motion.div>
      </motion.div>

    </section>
  );
};

export default Hero;