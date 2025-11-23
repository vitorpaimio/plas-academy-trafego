import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '',
  hoverEffect = false
}) => {
  return (
    <div className={`
      relative rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl
      overflow-hidden
      ${hoverEffect ? 'transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.04] hover:translate-y-[-2px] hover:shadow-2xl hover:shadow-[#FA4200]/10' : ''}
      ${className}
    `}>
      {children}
    </div>
  );
};