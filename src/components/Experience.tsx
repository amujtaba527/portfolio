import React from 'react';
import { Experience as ExperienceType } from '@/utils/types';
import { motion } from 'framer-motion';

const experiences: ExperienceType[] = [
  {
    id: 1,
    company: "Freelance",
    role: "Full Stack Developer",
    period: "2022 - PRESENT",
    description: [
      "Developing end-to-end web applications using React, Node.js, and PostgreSQL for diverse clients.",
      "Designing responsive and accessible user interfaces that follow modern design principles.",
      "Architecting scalable database schemas and implementing secure RESTful APIs.",
      "Managing deployment pipelines and cloud infrastructure using Docker and AWS."
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="bg-neo-purple border-b-4 border-black py-20 px-6 md:px-12 lg:px-24 overflow-hidden relative">
      {/* Decorative */}
      <div className="absolute top-0 right-0 p-4 opacity-30">
        <svg width="200" height="200" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="black" strokeWidth="2" fill="none" strokeDasharray="5,5" />
            <circle cx="50" cy="50" r="20" stroke="black" strokeWidth="2" fill="white" />
        </svg>
      </div>

      <motion.h2 
        className="text-5xl md:text-7xl font-display font-black uppercase mb-12 text-center text-white drop-shadow-[4px_4px_0_#000] text-stroke-2"
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        /var/log
      </motion.h2>

      <div className="max-w-4xl mx-auto">
        {experiences.map((exp, index) => (
          <motion.div 
            key={exp.id} 
            className="bg-neo-bg border-4 border-black p-0 shadow-neo-xl rounded-lg overflow-hidden"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 50 }}
            viewport={{ once: true }}
          >
            {/* Folder Tab Header */}
            <div className="bg-black text-white p-4 flex justify-between items-center border-b-4 border-black">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-neo-red"></div>
                    <div className="w-3 h-3 rounded-full bg-neo-yellow"></div>
                    <div className="w-3 h-3 rounded-full bg-neo-green"></div>
                </div>
                <span className="font-mono text-sm tracking-widest">{exp.period}</span>
            </div>

            <div className="p-8 md:p-10 relative">
                 <div className="absolute top-4 right-6 transform rotate-6 bg-neo-yellow text-black px-3 py-1 border-2 border-black font-bold font-mono text-xs shadow-neo-sm">
                    status: online
                 </div>

                <div className="flex flex-col mb-6">
                    <h3 className="text-3xl md:text-5xl font-display font-black uppercase mb-2">{exp.company}</h3>
                    <span className="font-mono font-bold text-lg md:text-xl text-neo-purple bg-black inline-block px-2 py-1 w-fit transform -rotate-1">{exp.role}</span>
                </div>
                
                <div className="bg-white border-3 border-black p-6 rounded-md shadow-neo-sm">
                    <ul className="list-disc list-outside ml-5 space-y-3 font-mono text-sm md:text-base font-medium">
                    {exp.description.map((item, i) => (
                        <li key={i} className="pl-2">{item}</li>
                    ))}
                    </ul>
                </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;