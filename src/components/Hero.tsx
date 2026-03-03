import React from 'react';
import { ShieldCheck, MessageCircle } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export default function Hero() {
  const ref = useReveal();

  return (
    <section id="inicio" className="relative overflow-hidden bg-white dark:bg-background-dark" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-8 z-10 reveal fade-left" style={{ animationDuration: '0.8s' }}>
          <div className="inline-block px-4 py-1 rounded-full bg-primary/5 dark:bg-primary/20 border border-primary/10">
            <span className="text-primary dark:text-gold text-xs font-bold tracking-widest uppercase font-display">Excelência Jurídica</span>
          </div>
          <h1 className="font-serif text-4xl lg:text-6xl font-bold text-primary dark:text-white leading-[1.1]">
            Soluções Jurídicas Estratégicas para <span className="text-gold">Proteger</span> o que é Importante para Você.
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed font-display">
            Advocacia e Consultoria Jurídica especializada em causas Cíveis, Família, Trabalhista e Empresarial — com atendimento humano, técnico e focado no seu resultado.
          </p>
          <div className="flex flex-col gap-4">
            <a href="https://wa.me/5571993476306" target="_blank" rel="noopener noreferrer" className="gold-gradient text-white px-8 py-4 rounded-xl text-lg font-bold shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-3 w-fit font-display cursor-pointer">
              <MessageCircle className="w-6 h-6" />
              Agendar Consultoria via WhatsApp
            </a>
            <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-display">
              <ShieldCheck className="text-gold w-5 h-5" />
              Atendimento ágil, sigiloso e personalizado. Tire suas dúvidas hoje mesmo.
            </p>
          </div>
        </div>
        <div className="flex-1 relative reveal fade-right" style={{ animationDuration: '1s', animationDelay: '0.2s' }}>
          <div className="absolute -inset-4 bg-gold/10 rounded-full blur-3xl"></div>
          <div className="relative rounded-2xl overflow-hidden border-8 border-white dark:border-slate-800 shadow-2xl aspect-[4/5]">
            <img
              src="/foto-corporativo.png"
              alt="Caroline Oliveira Lawyer"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
