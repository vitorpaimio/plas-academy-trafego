import React, { useState, useEffect } from 'react';
import { Button } from './ui/Button';
import { Zap, Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
        isScrolled ? 'bg-slate-950/80 backdrop-blur-md border-white/[0.08] py-4' : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FA4200] to-[#ff8c00] flex items-center justify-center shadow-[0_0_15px_rgba(250,66,0,0.5)] group-hover:shadow-[0_0_25px_rgba(250,66,0,0.7)] transition-all">
            <Zap className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="font-sans font-bold text-xl tracking-tight text-white">
            Plas <span className="text-slate-400 font-normal">Academy</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {['Recursos', 'Metodologia', 'Depoimentos', 'Preços'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Login</a>
          <Button size="sm" variant="primary">Começar Agora</Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-slate-300 hover:text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-950 border-b border-white/10 p-6 flex flex-col gap-4 animate-slide-up shadow-2xl">
          {['Recursos', 'Metodologia', 'Depoimentos', 'Preços'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-base font-medium text-slate-300 hover:text-[#FA4200] py-2 border-b border-white/5"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-4">
            <Button variant="outline" className="w-full justify-center">Login</Button>
            <Button variant="primary" className="w-full justify-center">Começar Agora</Button>
          </div>
        </div>
      )}
    </header>
  );
};