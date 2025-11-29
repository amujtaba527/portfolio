import React from 'react';
import { Project } from '@/utils/types';
import Button from './Button';
import { motion, Variants } from 'framer-motion';

const projects: Project[] = [
  {
    id: 1,
    title: "Chat App",
    description: "Cross-platform mobile application for chat with the feature of anonymous messaging in groups and intuitive UI.",
    techStack: ["Flutter", "Firebase", "Dart"],
    color: "bg-neo-yellow",
    github: "https://github.com/amujtaba527/chat_app"
  },
  {
    id: 2,
    title: "AI Chat Bot",
    description: "Full stack application leveraging Gemini API to generate marketing content. Built with a responsive React frontend and a Python FastAPI backend.",
    techStack: ["React", "Typesript", "Node.js", "Gemini API"],
    color: "bg-neo-pink",
    github: "https://github.com/amujtaba527/ai-voice-agent",
    link:"https://naukri-guru-voice-agent.vercel.app/"
  },
  {
    id: 3,
    title: "E-Commerce Store",
    description: "End-to-end e-commerce solution with a custom CMS, shopping cart functionality, and secure checkout process.",
    techStack: ["Nextjs", "Typescript", "PostgreSQL"],
    color: "bg-neo-blue",
    github: "https://github.com/amujtaba527/e-commerce",
    link: "https://nextjs-ecomm.vercel.app/"
  }
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 px-6 md:px-12 lg:px-24 bg-white border-b-4 border-black relative">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-end mb-16">
        <motion.h2 
          className="text-5xl md:text-8xl font-display font-black uppercase tracking-tighter text-stroke-2 text-white drop-shadow-[4px_4px_0_#000]"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Selected<br/>Works
        </motion.h2>
        <motion.div
            className="bg-neo-green p-4 border-3 border-black shadow-neo mt-6 md:mt-0 transform rotate-2"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            viewport={{ once: true }}
        >
            <p className="font-mono font-bold text-sm">
                // Frontend, Backend,<br/> and everything in between.
            </p>
        </motion.div>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {projects.map((project) => (
          <motion.div key={project.id} className="group" variants={item}>
            <div className="relative h-full">
                {/* Shadow Block */}
                <div className={`absolute top-2 left-2 w-full h-full border-3 border-black bg-black rounded-lg transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4`}></div>
                
                {/* Main Card */}
                <div className={`relative h-full ${project.color} border-3 border-black rounded-lg p-6 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1 group-hover:-translate-x-1`}>
                    
                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-2">
                            <span className="font-mono font-bold text-xs bg-white border-2 border-black px-2 py-0.5 rounded-full">0{project.id}</span>
                            <div className="flex gap-1">
                                <div className="w-3 h-3 rounded-full border-2 border-black bg-white"></div>
                                <div className="w-3 h-3 rounded-full border-2 border-black bg-white"></div>
                            </div>
                        </div>
                        <h3 className="text-2xl md:text-3xl font-display font-black uppercase leading-tight mb-2">{project.title}</h3>
                    </div>

                    {/* Content */}
                    <div className="bg-white border-3 border-black p-4 rounded-md mb-6 shadow-neo-sm">
                        <p className="font-mono text-sm font-medium line-clamp-4">
                            {project.description}
                        </p>
                    </div>
                    
                    {/* Footer */}
                    <div>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {project.techStack.map((t : string) => (
                                <span key={t} className="text-xs font-bold uppercase bg-white px-2 py-1 border-2 border-black rounded-md">
                                {t}
                                </span>
                            ))}
                        </div>
                        
                        <div className="flex gap-3">
                            {project.link && (
                                <a href={project.link} target="_blank" rel="noreferrer" className="flex-1 text-center font-mono font-bold text-sm py-2 bg-white border-2 border-black rounded-md hover:bg-black hover:text-white transition-colors">
                                    Live Demo
                                </a>
                            )}
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noreferrer" className="flex-1 text-center font-mono font-bold text-sm py-2 bg-white border-2 border-black rounded-md hover:bg-black hover:text-white transition-colors">
                                    Code
                                </a>
                            )}
                            {!project.link && !project.github && (
                                <Button variant="outline" className="w-full text-sm py-2 bg-white">
                                    Details
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <div className="mt-20 text-center relative z-10">
        <a href="https://github.com/amujtaba527" target="_blank" rel="noreferrer" className="inline-block font-mono font-bold text-xl bg-black text-white px-8 py-4 border-3 border-transparent hover:bg-white hover:text-black hover:border-black hover:shadow-neo-lg transition-all rounded-md">
          git checkout github &rarr;
        </a>
      </div>
    </section>
  );
};

export default Projects;