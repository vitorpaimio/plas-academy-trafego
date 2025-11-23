import React from 'react';
import { GlassCard } from './ui/GlassCard';
import { Layers, Zap, Target, BarChart, GitBranch, MousePointerClick } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-6 h-6 text-[#FA4200]" />,
    title: "Criação Automática",
    description: "Gere 50+ variações de copy e criativo em segundos. Teste tudo sem esforço manual."
  },
  {
    icon: <Target className="w-6 h-6 text-blue-400" />,
    title: "Segmentação Preditiva",
    description: "Nossa IA analisa padrões de comportamento para encontrar seu público ideal antes da concorrência."
  },
  {
    icon: <GitBranch className="w-6 h-6 text-purple-400" />,
    title: "Regras de Escala",
    description: "Configure triggers inteligentes. Se o CPA cair, o orçamento sobe. Sem intervenção humana."
  },
  {
    icon: <BarChart className="w-6 h-6 text-green-400" />,
    title: "Relatórios Unificados",
    description: "Dashboards que consolidam Meta, Google e TikTok Ads em uma única visão cristalina."
  },
  {
    icon: <Layers className="w-6 h-6 text-yellow-400" />,
    title: "Gestão Multi-Contas",
    description: "Gerencie 50 clientes com a mesma facilidade que gerencia 5. A estrutura se replica automaticamente."
  },
  {
    icon: <MousePointerClick className="w-6 h-6 text-pink-400" />,
    title: "Otimização de Click",
    description: "Algoritmos que detectam cliques fraudulentos e otimizam a taxa de conversão da landing page."
  }
];

export const Features: React.FC = () => {
  return (
    <section id="recursos" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 max-w-3xl">
            <span className="text-[#FA4200] font-mono text-sm tracking-widest uppercase mb-2 block">Recursos Poderosos</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                O Sistema Operacional do <br />
                <span className="text-slate-500">Gestor Moderno.</span>
            </h2>
            <p className="text-slate-400 text-lg">
                Substitua planilhas, zaps quebrados e tarefas manuais por um ecossistema fluido e inteligente.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
                <GlassCard key={idx} hoverEffect className="p-8 group">
                    <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                        {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                </GlassCard>
            ))}
        </div>
      </div>
      
      {/* Decorative background grid */}
      <div className="absolute top-0 left-0 w-full h-full z-[-1] opacity-20" 
           style={{ 
               backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)', 
               backgroundSize: '40px 40px' 
           }}>
      </div>
    </section>
  );
};