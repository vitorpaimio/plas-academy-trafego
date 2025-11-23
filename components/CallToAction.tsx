import React from 'react';
import { Button } from './ui/Button';

export const CallToAction: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#FA4200]/10"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-slate-950 via-transparent to-slate-950"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                Pronto para automatizar <br/>
                sua liberdade?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                Junte-se a elite dos gestores de tráfego que usam IA para trabalhar menos e lucrar mais.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="min-w-[200px] text-lg">
                    Garantir Minha Vaga
                </Button>
                <Button size="lg" variant="secondary" className="min-w-[200px] text-lg">
                    Falar com Consultor
                </Button>
            </div>
        </div>
    </section>
  );
};