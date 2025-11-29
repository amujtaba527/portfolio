import React from 'react';

interface MarqueeProps {
  text: string;
  direction?: 'left' | 'right';
  className?: string;
}

const Marquee: React.FC<MarqueeProps> = ({ text, direction = 'left', className = '' }) => {
  return (
    <div className={`relative flex overflow-x-hidden border-y-4 border-black ${className} ${!className.includes('bg-') ? 'bg-black text-white' : ''} py-4`}>
      <div className={`animate-marquee whitespace-nowrap flex`}>
        <span className="text-2xl font-display font-black uppercase tracking-wider mx-6">{text}</span>
        <span className="text-2xl font-display font-black uppercase tracking-wider mx-6">{text}</span>
        <span className="text-2xl font-display font-black uppercase tracking-wider mx-6">{text}</span>
        <span className="text-2xl font-display font-black uppercase tracking-wider mx-6">{text}</span>
        <span className="text-2xl font-display font-black uppercase tracking-wider mx-6">{text}</span>
        <span className="text-2xl font-display font-black uppercase tracking-wider mx-6">{text}</span>
        <span className="text-2xl font-display font-black uppercase tracking-wider mx-6">{text}</span>
        <span className="text-2xl font-display font-black uppercase tracking-wider mx-6">{text}</span>
      </div>
    </div>
  );
};

export default Marquee;