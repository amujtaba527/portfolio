'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const About: React.FC = () => {
  const skills = [
    "JavaScript", "TypeScript", "React", "Node.js", "Express",
    "Python", "FASTAPI", "LangChain", "PostgreSQL", "MongoDB",
    "TailwindCSS", "Next.js", "Docker", "AWS", "Git"
  ];

  return (
    <section id="about" className="flex flex-col md:flex-row border-b-4 border-black overflow-hidden bg-neo-bg">
      {/* Left Column: Image/Visual */}
      <motion.div
        className="w-full md:w-1/2 min-h-[400px] border-b-4 md:border-b-0 md:border-r-4 border-black p-8 md:p-16 bg-neo-yellow flex items-center justify-center relative overflow-hidden"
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "circOut" }}
        viewport={{ once: true }}
      >
        {/* Abstract "Photo" Frame */}
        <div className="relative w-64 h-80 md:w-80 md:h-96 bg-white border-4 border-black shadow-neo-xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-black rounded-full opacity-20"></div>
          <div className="w-full h-full p-4 flex flex-col">
            <div className="flex-1 bg-neo-purple border-2 border-black mb-4 overflow-hidden relative group">
              {/* Replace this div with an <img> tag for your real photo */}
              <Image src="/img.jpg" alt="Ahmad Mujtaba" width={1000} height={1000} className="w-full h-full object-cover" />
            </div>
            <div className="h-8 flex items-center justify-between font-mono font-bold text-xs">
              <span>AHMAD.DEV</span>
              <span>PROFILE</span>
            </div>
          </div>
        </div>

        {/* Floating Shapes */}
        <motion.div
          className="absolute top-10 left-10 w-12 h-12 bg-neo-green border-3 border-black rounded-full"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-16 h-16 bg-neo-pink border-3 border-black transform rotate-45"
          animate={{ rotate: [45, 90, 45] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

      </motion.div>

      {/* Right Column: Text */}
      <div className="w-full md:w-1/2 p-8 md:p-20 bg-neo-bg flex flex-col justify-center relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-neo-blue rounded-bl-full border-l-4 border-b-4 border-black hidden md:block"></div>

        <motion.h2
          className="text-5xl md:text-7xl font-display font-black uppercase mb-8 relative inline-block"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Who Am I?
          <span className="absolute -bottom-2 left-0 w-full h-4 bg-neo-green -z-10 transform -rotate-1"></span>
        </motion.h2>

        <motion.p
          className="font-mono text-base md:text-lg leading-relaxed mb-10 bg-white p-6 border-3 border-black shadow-neo-sm"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          I am Ahmad Mujtaba, a <span className="font-bold bg-neo-yellow px-1">Full Stack Developer</span> who enjoys dabbling in every layer of the stack.
          Whether it's centering a div in CSS, designing a database schema, or configuring a CI/CD pipeline, I know a little bit of everything.
          I build complete, end-to-end web solutions.
        </motion.p>

        <div>
          <motion.h3
            className="text-2xl font-bold font-display uppercase mb-6 flex items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <span className="w-4 h-4 bg-black block"></span>
            Toolbox
          </motion.h3>
          <motion.div
            className="flex flex-wrap gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
              hidden: {}
            }}
          >
            {skills.map((skill, index) => (
              <motion.span
                key={index}
                className="px-4 py-2 bg-white border-2 border-black font-mono text-sm font-bold shadow-neo-sm hover:bg-black hover:text-white hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo transition-all cursor-default rounded-md"
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1 }
                }}
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;