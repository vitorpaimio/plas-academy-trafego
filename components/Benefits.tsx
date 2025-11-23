import React from 'react';
import { GlassCard } from './ui/GlassCard';
import { X, Check } from 'lucide-react';

export const Benefits: React.FC = () => {
  return (
    <section id="metodologia" className="py-24 bg-slate-900/30 border-y border-white/[0.05] relative overflow-hidden">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FA4200] rounded-full mix-blend-color filter blur-[150px] opacity-5"></div>

       <div className="container mx-auto px-6 relative z-10">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">A Evolução Natural</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Deixe o trabalho braçal para os robôs. Assuma o controle estratégico da sua operação.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-5xl mx-auto">
            {/* Old Way */}
            <div className="space-y-8 opacity-60 hover:opacity-100 transition-opacity duration-500">
                <div className="text-center">
                    <h3 className="text-xl font-bold text-slate-400 mb-2">O Gestor Tradicional</h3>
                    <div className="h-1 w-12 bg-slate-700 mx-auto rounded-full"></div>
                </div>
                
                <ul className="space-y-4">
                    {[
                        "Sobe campanhas manualmente (2h/dia)",
                        "Planilhas desatualizadas",
                        "Esquece de pausar ads ruins no fds",
                        "Limitado a 3-4 clientes bons",
                        "Burnout e ansiedade constante"
                    ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-400">
                            <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* New Way */}
            <GlassCard className="p-8 border-[#FA4200]/30 bg-gradient-to-b from-[#FA4200]/5 to-transparent">
                <div className="text-center mb-8">
                    <h3 className="text-xl font-bold text-white mb-2">O Gestor Plas Academy</h3>
                    <div className="h-1 w-12 bg-[#FA4200] mx-auto rounded-full shadow-[0_0_10px_#FA4200]"></div>
                </div>
                
                <ul className="space-y-4">
                    {[
                        "Agentes IA sobem e testam tudo",
                        "Dashboards em tempo real",
                        "Otimização 24/7 automática",
                        "Escala para 20+ clientes sozinho",
                        "Foca em estratégia e criativo"
                    ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-200">
                            <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-3 h-3 text-green-400" />
                            </div>
                            <span className="font-medium">{item}</span>
                        </li>
                    ))}
                </ul>
            </GlassCard>
         </div>
       </div>
    </section>
  );
};