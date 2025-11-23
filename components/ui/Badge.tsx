import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, className = '' }) => {
  return (
    <span className={`
      inline-flex items-center rounded-full border border-[#FA4200]/30 bg-[#FA4200]/10 px-3 py-1
      text-xs font-mono font-medium text-[#FA4200] uppercase tracking-wider
      ${className}
    `}>
      {children}
    </span>
  );
};