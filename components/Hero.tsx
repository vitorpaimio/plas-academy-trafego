import React from 'react';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Play, Activity, Cpu, BarChart3, Globe, ShieldCheck, Bot } from 'lucide-react';
import { GlassCard } from './ui/GlassCard';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-[#FA4200] rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-blob"></div>
        <div className="absolute top-[20%] right-[20%] w-[400px] h-[400px] bg-indigo-600 rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-[10%] left-[30%] w-[600px] h-[400px] bg-slate-800 rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
          <div className="animate-fade-in opacity-0" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            <Badge className="mb-6">Nova Era do Tráfego Pago</Badge>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 animate-fade-in opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            Escala Sem <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500">Sobrecarga</span>.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FA4200] to-[#ff8c00]">Automação com IA</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed animate-fade-in opacity-0" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
            Pare de subir campanhas manualmente. A Plas Academy ensina você a construir agentes de IA que otimizam, escalam e gerenciam anúncios 24/7.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 animate-fade-in opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            <Button size="lg" className="group w-full sm:w-auto">
              Entrar na Lista de Espera
              <Bot className="ml-2 w-5 h-5 group-hover:animate-bounce" />
            </Button>
            <Button size="lg" variant="outline" className="group w-full sm:w-auto">
              <Play className="mr-2 w-4 h-4 fill-current" />
              Ver Demo
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm text-slate-500 animate-fade-in opacity-0" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-xs overflow-hidden">
                    <img src={`https://picsum.photos/32/32?random=${i}`} alt="User" className="w-full h-full object-cover opacity-80" />
                </div>
              ))}
            </div>
            <p>+1.200 Gestores automatizando agora</p>
          </div>
        </div>

        {/* Generative UI Illustration */}
        <div className="relative w-full max-w-5xl mx-auto mt-12 animate-slide-up opacity-0" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
          {/* Main Dashboard Simulator */}
          <GlassCard className="aspect-[16/9] md:aspect-[21/9] border-slate-700/50 shadow-2xl bg-[#0f172a]/60">
             {/* Simulated Header */}
             <div className="h-12 border-b border-white/[0.08] flex items-center px-6 justify-between bg-white/[0.02]">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="flex gap-4 font-mono text-xs text-slate-500">
                    <span>cpu_usage: 12%</span>
                    <span className="text-[#FA4200]">active_agents: 4</span>
                </div>
             </div>
             
             <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
                {/* Left Col - Stats */}
                <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                        <div className="flex items-center gap-3 mb-2">
                            <Activity className="w-4 h-4 text-[#FA4200]" />
                            <span className="text-xs font-mono text-slate-400 uppercase">ROAS em Tempo Real</span>
                        </div>
                        <div className="text-3xl font-bold text-white">4.8x</div>
                        <div className="text-xs text-green-400 mt-1">+12.5% vs ontem</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                        <div className="flex items-center gap-3 mb-2">
                            <BarChart3 className="w-4 h-4 text-blue-400" />
                            <span className="text-xs font-mono text-slate-400 uppercase">Investimento</span>
                        </div>
                        <div className="text-3xl font-bold text-white">R$ 12.4k</div>
                        <div className="h-1 w-full bg-slate-800 mt-3 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 w-[70%]"></div>
                        </div>
                    </div>
                </div>

                {/* Middle Col - Graph Simulation */}
                <div className="md:col-span-2 rounded-xl bg-white/[0.03] border border-white/[0.05] p-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FA4200]/5 to-transparent pointer-events-none"></div>
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-xs font-mono text-slate-400 uppercase">Performance de Campanha (AI Optimized)</span>
                        <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Autopilot On</Badge>
                    </div>
                    <div className="flex items-end gap-2 h-32 w-full px-2">
                        {[40, 65, 45, 80, 55, 90, 70, 85, 100, 95, 110, 120].map((h, i) => (
                            <div key={i} className="flex-1 bg-slate-700/30 rounded-t-sm relative group">
                                <div 
                                    style={{ height: `${h}%` }} 
                                    className={`w-full absolute bottom-0 rounded-t-sm transition-all duration-500 ${i > 6 ? 'bg-[#FA4200]' : 'bg-slate-600'}`}
                                >
                                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-[10px] px-2 py-1 rounded border border-slate-600">
                                        {h * 12} conv.
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
             </div>
          </GlassCard>

          {/* Floating Elements */}
          <div className="absolute -right-8 -top-12 p-4 bg-slate-900/90 backdrop-blur-md rounded-xl border border-white/10 shadow-xl animate-bounce duration-[3000ms]">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-green-400" />
                </div>
                <div>
                    <div className="text-xs text-slate-400">Bloqueio Evitado</div>
                    <div className="text-sm font-bold text-white">Contingência Ativa</div>
                </div>
            </div>
          </div>
          
          <div className="absolute -left-8 bottom-12 p-4 bg-slate-900/90 backdrop-blur-md rounded-xl border border-white/10 shadow-xl animate-bounce duration-[4000ms]">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                    <div className="text-xs text-slate-400">Processando</div>
                    <div className="text-sm font-bold text-white">2,405 Variações</div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};