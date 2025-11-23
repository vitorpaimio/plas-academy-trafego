import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Benefits } from './components/Benefits';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import { CallToAction } from './components/CallToAction';

const App: React.FC = () => {
  // Scroll progress for reading bar
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-[#FA4200] selection:text-white overflow-x-hidden font-sans">
      {/* Reading Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-[#FA4200] z-50 transition-all duration-100 ease-out shadow-[0_0_10px_#FA4200]"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      <Header />
      
      <main className="flex flex-col w-full">
        <Hero />
        <Features />
        <Benefits />
        <Pricing />
        <CallToAction />
      </main>

      <Footer />
      
      {/* Background Noise Texture */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[9999] mix-blend-overlay" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
    </div>
  );
};

export default App;