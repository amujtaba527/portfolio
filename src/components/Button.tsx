'use client';
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "px-6 py-3 font-bold font-mono text-lg transition-all duration-200 border-3 border-black rounded-md active:shadow-none active:translate-x-[4px] active:translate-y-[4px]";
  
  const variants = {
    primary: "bg-neo-yellow text-black shadow-neo hover:shadow-neo-lg hover:-translate-y-1 hover:-translate-x-1",
    secondary: "bg-neo-pink text-black shadow-neo hover:shadow-neo-lg hover:-translate-y-1 hover:-translate-x-1",
    accent: "bg-neo-blue text-black shadow-neo hover:shadow-neo-lg hover:-translate-y-1 hover:-translate-x-1",
    outline: "bg-white text-black shadow-neo hover:bg-gray-50 hover:shadow-neo-lg hover:-translate-y-1 hover:-translate-x-1"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;