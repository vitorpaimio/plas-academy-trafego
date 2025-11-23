import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  withIcon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  withIcon = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FA4200] focus:ring-offset-slate-950 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-[#FA4200] text-white hover:bg-[#D93600] shadow-[0_0_20px_-5px_rgba(250,66,0,0.5)] border border-transparent",
    secondary: "bg-white text-slate-950 hover:bg-slate-200 shadow-lg border border-transparent",
    outline: "bg-transparent text-slate-200 border border-white/20 hover:bg-white/5 hover:border-white/40 backdrop-blur-sm",
    ghost: "bg-transparent text-slate-400 hover:text-white hover:bg-white/5"
  };

  const sizes = {
    sm: "h-8 px-4 text-xs",
    md: "h-10 px-6 text-sm",
    lg: "h-12 px-8 text-base"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
      {withIcon && <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />}
    </button>
  );
};