import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/amujtaba527/' },
    { name: 'GitHub', url: 'https://github.com/amujtaba527/' },
    { name: 'Instagram', url: 'https://www.instagram.com/syed_ahmadmujtaba/' }
  ];

  return (
    <footer className="bg-white border-t-4 border-black relative overflow-hidden pt-16 pb-8 px-6 md:px-12 lg:px-24">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-24 h-24 md:w-48 md:h-48 bg-neo-yellow rounded-bl-full border-l-4 border-b-4 border-black z-0"></div>
      
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start mb-20 gap-12">
        
        {/* Brand / CTA */}
        <div className="max-w-md">
            <h3 className="font-display font-black text-4xl md:text-5xl uppercase mb-6 leading-[0.9]">
                Ready to make<br/>
                <span className="bg-neo-pink px-2 inline-block transform -rotate-2 border-2 border-black shadow-neo-sm">Noise?</span>
            </h3>
            <p className="font-mono font-bold text-sm mb-8 border-l-4 border-black pl-4 py-1">
                Creating digital experiences that stick. <br/>
                Based on the internet, available worldwide.
            </p>
            <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-mono font-bold text-white transition-all duration-200 bg-black border-2 border-transparent hover:bg-white hover:text-black hover:border-black hover:shadow-neo focus:outline-none ring-offset-2 focus:ring-2"
            >
                START A PROJECT &rarr;
            </button>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-x-12 gap-y-8 font-mono font-bold text-sm md:text-base">
            <div className="flex flex-col gap-3">
                <span className="uppercase text-xs text-gray-500 mb-2 border-b-2 border-black pb-1 w-fit">Socials</span>
                {socialLinks.map(link => (
                    <Link key={link.name} href={link.url} target="_blank" className="hover:text-neo-blue hover:translate-x-1 transition-transform uppercase flex items-center gap-2 group">
                        {link.name}
                    </Link>
                ))}
            </div>
            <div className="flex flex-col gap-3">
                 <span className="uppercase text-xs text-gray-500 mb-2 border-b-2 border-black pb-1 w-fit">Sitemap</span>
                 <button onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'})} className="text-left hover:text-neo-green hover:translate-x-1 transition-transform uppercase">About</button>
                 <button onClick={() => document.getElementById('projects')?.scrollIntoView({behavior: 'smooth'})} className="text-left hover:text-neo-green hover:translate-x-1 transition-transform uppercase">Work</button>
                 <button onClick={() => document.getElementById('experience')?.scrollIntoView({behavior: 'smooth'})} className="text-left hover:text-neo-green hover:translate-x-1 transition-transform uppercase">XP</button>
            </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t-4 border-black pt-8 flex flex-col-reverse md:flex-row justify-between items-end md:items-center gap-6 relative">
        <div className="w-full md:w-auto">
            <h1 className="font-display font-black text-[12vw] md:text-8xl leading-none tracking-tighter text-black select-none pointer-events-none">
                AHMAD<span className="text-neo-blue">.</span>
            </h1>
        </div>
        
        <div className="flex flex-col items-end gap-4 font-mono text-xs font-bold w-full md:w-auto">
            <button 
                onClick={scrollToTop} 
                className="bg-neo-yellow border-2 border-black px-6 py-3 shadow-neo hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all flex items-center gap-2 mb-4 md:mb-0"
            >
                BACK_TO_TOP <span className="text-lg">↑</span>
            </button>
            <span className="bg-gray-100 px-2 py-1 border border-black rounded-sm">© {new Date().getFullYear()} AHMAD MUJTABA</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;