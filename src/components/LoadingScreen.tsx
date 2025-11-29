import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return 100;
        }
        return Math.min(prev + Math.floor(Math.random() * 10) + 1, 100);
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] bg-neo-yellow flex flex-col items-center justify-center font-mono text-black selection:bg-black selection:text-white"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="w-full max-w-lg px-8 relative">
        <h1 className="text-4xl md:text-6xl font-display font-black uppercase mb-8 text-center tracking-tighter">
            System<br/>Booting
        </h1>

        <div className="flex justify-between items-end mb-2">
            <span className="text-lg font-bold">LOADING_RESOURCES...</span>
            <span className="text-4xl font-black bg-white border-2 border-black px-2 shadow-neo-sm">{progress}%</span>
        </div>
        
        {/* Chunky Progress Bar */}
        <div className="w-full h-16 border-4 border-black bg-white p-2 relative shadow-neo rounded-md">
            <motion.div 
                className="h-full bg-neo-pink border-2 border-black relative overflow-hidden"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
            >
                {/* Stripes */}
                 <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(45deg, rgba(0,0,0,0.1) 25%, transparent 25%, transparent 50%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.1) 75%, transparent 75%, transparent)', backgroundSize: '20px 20px' }}></div>
            </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;