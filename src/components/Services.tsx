import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    title: "Frontend Dev",
    description: "Pixel-perfect, responsive UIs with React, Next.js, and Tailwind. Interactions powered by Framer Motion.",
    icon: "💻",
    color: "bg-neo-blue"
  },
  {
    title: "Backend Systems",
    description: "Robust REST & GraphQL APIs, database architecture (SQL/NoSQL), and microservices using Node & Python.",
    icon: "⚙️",
    color: "bg-neo-pink"
  },
  {
    title: "DevOps & Cloud",
    description: "Scalable infrastructure with AWS/GCP, Docker containerization, and automated CI/CD pipelines.",
    icon: "🚀",
    color: "bg-neo-yellow"
  },
  {
    title: "AI Engineering",
    description: "Integrating LLMs (Gemini, OpenAI) into web apps for smart features and automated content generation.",
    icon: "🤖",
    color: "bg-neo-green"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 px-6 md:px-12 lg:px-24 bg-white border-b-4 border-black relative overflow-hidden">
        {/* Background Dots */}
        <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>

        <motion.div 
            className="relative z-10 max-w-7xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
        >
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                <h2 className="text-5xl md:text-7xl font-display font-black uppercase text-black drop-shadow-[4px_4px_0_rgba(0,0,0,0.2)]">
                    What I <span className="text-neo-purple underline decoration-4 decoration-black underline-offset-4">Do</span>
                </h2>
                <div className="bg-black text-white px-4 py-2 font-mono font-bold text-sm transform rotate-2 border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition-colors">
                    // SOLVING PROBLEMS
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {services.map((service, index) => (
                    <motion.div 
                        key={index}
                        className={`border-3 border-black p-6 ${service.color} shadow-neo hover:shadow-neo-lg hover:-translate-y-2 transition-all duration-200 rounded-lg flex flex-col`}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <div className="text-4xl mb-4 bg-white border-2 border-black w-16 h-16 flex items-center justify-center rounded-full shadow-neo-sm">
                            {service.icon}
                        </div>
                        <h3 className="font-display font-black text-2xl uppercase mb-3 leading-tight wrap-break-word">
                            {service.title}
                        </h3>
                        <p className="font-mono text-sm font-bold opacity-90 leading-relaxed">
                            {service.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    </section>
  );
};

export default Services;