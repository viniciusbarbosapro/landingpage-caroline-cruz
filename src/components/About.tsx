import React from 'react';
import { useReveal } from '../hooks/useReveal';

export default function About() {
  const ref = useReveal();

  return (
    <section id="sobre" className="py-24 bg-primary text-white overflow-hidden relative" ref={ref}>
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gold/5 -skew-x-12 transform translate-x-20"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2 reveal fade-left" style={{ animationDuration: '0.8s' }}>
            <div className="relative inline-block w-full">
              <div className="relative z-10 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/posemesa.png"
                  alt="Caroline Oliveira Profile"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border-l-8 border-b-8 border-gold z-0"></div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-6 reveal fade-right" style={{ animationDuration: '0.8s', animationDelay: '0.2s' }}>
            <h2 className="text-gold font-bold tracking-widest uppercase font-display">Sobre a Especialista</h2>
            <h3 className="font-serif text-4xl font-bold leading-tight">Caroline Oliveira: Estratégia Jurídica com <span className="text-gold">Propósito</span></h3>
            <div className="space-y-4 text-white/80 leading-relaxed text-lg font-display">
              <p>Bacharela em Direito com sólida formação e constante atualização, Caroline Oliveira consolidou sua carreira através de uma atuação pautada pela ética e pelo rigor técnico. Sua abordagem une o conhecimento jurídico aprofundado a uma visão estratégica necessária para resolver conflitos complexos.</p>
              <p>Como humanista técnica, Caroline acredita que cada caso exige uma solução personalizada. Sua missão é oferecer segurança jurídica para que seus clientes possam focar no que realmente importa em suas vidas e negócios.</p>
            </div>
            <div className="flex gap-4 pt-4 font-display">
              <div className="flex flex-col">
                <span className="text-gold text-3xl font-bold">100%</span>
                <span className="text-xs uppercase tracking-tighter">Comprometimento</span>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="flex flex-col">
                <span className="text-gold text-3xl font-bold">Bio</span>
                <span className="text-xs uppercase tracking-tighter">Humanista Técnica</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
