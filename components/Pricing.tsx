import React from 'react';
import { Button } from './ui/Button';
import { GlassCard } from './ui/GlassCard';
import { CheckCircle2 } from 'lucide-react';

const plans = [
  {
    name: "Start",
    price: "0",
    period: "Gratuito",
    description: "Acesso à comunidade e ferramentas básicas.",
    features: [
        "Acesso ao Discord",
        "3 Agentes de IA Básicos",
        "Dashboard Simplificado",
        "Curso Introdutório"
    ],
    cta: "Começar Grátis",
    highlight: false
  },
  {
    name: "Pro",
    price: "297",
    period: "/mês",
    description: "Para gestores que querem escalar sua operação.",
    features: [
        "Tudo do Start",
        "Agentes de Otimização Ilimitados",
        "Criação de Criativos com IA",
        "Relatórios White-label",
        "Suporte Prioritário"
    ],
    cta: "Assinar Pro",
    highlight: true
  },
  {
    name: "Agency",
    price: "997",
    period: "/mês",
    description: "Para agências com times e múltiplos clientes.",
    features: [
        "Tudo do Pro",
        "Múltiplos Usuários",
        "API de Integração",
        "Consultoria Mensal",
        "Gestor de Conta Dedicado"
    ],
    cta: "Falar com Vendas",
    highlight: false
  }
];

export const Pricing: React.FC = () => {
  return (
    <section id="precos" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Investimento Inteligente</h2>
            <p className="text-slate-400 text-lg">
                Quanto custa NÃO ter automação hoje? Escolha o plano que se adapta ao seu momento de escala.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
            {plans.map((plan, idx) => (
                <GlassCard 
                    key={idx} 
                    className={`p-8 relative ${plan.highlight ? 'border-[#FA4200]/50 bg-[#FA4200]/5 scale-105 z-10 shadow-2xl shadow-[#FA4200]/10' : 'bg-slate-900/20'}`}
                >
                    {plan.highlight && (
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FA4200] text-white px-4 py-1 rounded-full text-xs font-bold tracking-wide uppercase shadow-lg">
                            Mais Popular
                        </div>
                    )}
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                        <p className="text-slate-400 text-sm min-h-[40px]">{plan.description}</p>
                    </div>
                    <div className="mb-8 flex items-baseline">
                        <span className="text-sm text-slate-400 mr-1">R$</span>
                        <span className="text-4xl font-bold text-white">{plan.price}</span>
                        <span className="text-slate-500 ml-2">{plan.period}</span>
                    </div>
                    
                    <ul className="space-y-4 mb-8">
                        {plan.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-3 text-sm text-slate-300">
                                <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.highlight ? 'text-[#FA4200]' : 'text-slate-500'}`} />
                                {feature}
                            </li>
                        ))}
                    </ul>

                    <Button 
                        variant={plan.highlight ? 'primary' : 'outline'} 
                        className="w-full"
                    >
                        {plan.cta}
                    </Button>
                </GlassCard>
            ))}
        </div>
      </div>
    </section>
  );
};