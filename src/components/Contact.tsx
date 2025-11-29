import React from 'react';
import Button from './Button';
import { motion } from 'framer-motion';
import Link from 'next/link';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 px-6 md:px-12 lg:px-24 bg-neo-blue border-b-4 border-black relative overflow-hidden">
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }}>
      </div>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 relative z-10 items-center">
        
        {/* Text Side */}
        <div className="w-full md:w-1/2 text-center md:text-left">
             <motion.div 
                className="inline-block bg-neo-yellow border-3 border-black px-4 py-1 mb-6 shadow-neo transform -rotate-2"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
            >
                <span className="font-mono font-bold text-sm">INBOX OPEN</span>
            </motion.div>

            <motion.h2 
            className="text-5xl md:text-8xl font-display font-black uppercase mb-6 leading-none"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            >
            Let's<br/>Talk
            </motion.h2>
            <motion.p 
            className="font-mono text-base md:text-xl mb-8 font-bold bg-white inline-block p-2 border-2 border-black"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            >
            Have a project in mind? Looking for a senior engineer? 
            Just want to say hi?
            </motion.p>

             <motion.div 
                className="flex flex-wrap justify-center md:justify-start gap-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
            >
                <Link href="https://www.linkedin.com/in/amujtaba527/" target="_blank" className="bg-white px-4 py-2 border-3 border-black font-bold font-mono hover:bg-black hover:text-white transition-colors shadow-neo-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] rounded-md">LinkedIn</Link>
                <Link href="https://github.com/amujtaba527/" target="_blank" className="bg-white px-4 py-2 border-3 border-black font-bold font-mono hover:bg-black hover:text-white transition-colors shadow-neo-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] rounded-md">GitHub</Link>
            </motion.div>
        </div>

        {/* Form Side */}
        <motion.div 
          className="w-full md:w-1/2 bg-white p-8 border-4 border-black shadow-neo-xl rounded-lg relative"
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="absolute -top-3 -right-3 w-10 h-10 bg-neo-pink border-3 border-black rounded-full z-20"></div>
          <div className="absolute -bottom-3 -left-3 w-8 h-8 bg-neo-green border-3 border-black transform rotate-45 z-20"></div>

          <form className="flex flex-col gap-5 text-left">
            <div>
              <label className="font-mono font-bold uppercase text-xs mb-2 bg-neo-yellow inline-block px-2 border-2 border-black">Name</label>
              <input type="text" className="w-full bg-neo-bg border-3 border-black p-4 font-mono focus:shadow-neo focus:outline-none transition-all rounded-md text-sm md:text-base font-bold placeholder:text-gray-400" placeholder="Ahmad Mujtaba" />
            </div>
            <div>
              <label className="font-mono font-bold uppercase text-xs mb-2 bg-neo-yellow inline-block px-2 border-2 border-black">Email</label>
              <input type="email" className="w-full bg-neo-bg border-3 border-black p-4 font-mono focus:shadow-neo focus:outline-none transition-all rounded-md text-sm md:text-base font-bold placeholder:text-gray-400" placeholder="amujtaba527@gmail.com" />
            </div>
            <div>
              <label className="font-mono font-bold uppercase text-xs mb-2 bg-neo-yellow inline-block px-2 border-2 border-black">Message</label>
              <textarea rows={4} className="w-full bg-neo-bg border-3 border-black p-4 font-mono focus:shadow-neo focus:outline-none transition-all rounded-md text-sm md:text-base font-bold placeholder:text-gray-400" placeholder="TYPE YOUR MESSAGE..." />
            </div>
            <Button type="button" variant="secondary" className="w-full mt-2 text-xl">
              SEND IT 🚀
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;