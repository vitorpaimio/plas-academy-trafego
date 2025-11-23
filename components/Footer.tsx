import React from 'react';
import { Zap, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/[0.05] pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
                <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FA4200] to-[#ff8c00] flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white fill-white" />
                    </div>
                    <span className="font-sans font-bold text-xl text-white">
                        Plas Academy
                    </span>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">
                    Automação de tráfego e inteligência artificial para gestores que buscam escala sem burnout.
                </p>
            </div>
            
            <div>
                <h4 className="text-white font-bold mb-4">Produto</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                    <li><a href="#" className="hover:text-[#FA4200] transition-colors">Recursos</a></li>
                    <li><a href="#" className="hover:text-[#FA4200] transition-colors">Integrações</a></li>
                    <li><a href="#" className="hover:text-[#FA4200] transition-colors">Preços</a></li>
                    <li><a href="#" className="hover:text-[#FA4200] transition-colors">Roadmap</a></li>
                </ul>
            </div>

            <div>
                <h4 className="text-white font-bold mb-4">Empresa</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                    <li><a href="#" className="hover:text-[#FA4200] transition-colors">Sobre Nós</a></li>
                    <li><a href="#" className="hover:text-[#FA4200] transition-colors">Blog</a></li>
                    <li><a href="#" className="hover:text-[#FA4200] transition-colors">Carreiras</a></li>
                    <li><a href="#" className="hover:text-[#FA4200] transition-colors">Contato</a></li>
                </ul>
            </div>

            <div>
                <h4 className="text-white font-bold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                    <li><a href="#" className="hover:text-[#FA4200] transition-colors">Privacidade</a></li>
                    <li><a href="#" className="hover:text-[#FA4200] transition-colors">Termos de Uso</a></li>
                </ul>
            </div>
        </div>

        <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-600 text-sm">
                © 2024 Plas Academy. Todos os direitos reservados.
            </p>
            <div className="flex gap-4">
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
            </div>
        </div>
      </div>
    </footer>
  );
};