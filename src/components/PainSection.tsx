import React from 'react';
import { useReveal } from '../hooks/useReveal';

export default function PainSection() {
  const ref = useReveal();

  return (
    <section className="py-20 bg-background-light dark:bg-slate-900/50" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 text-center reveal fade-up" style={{ animationDuration: '0.8s' }}>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary dark:text-white mb-6">
          Segurança Jurídica para que sua vida não vire um pesadelo.
        </h2>
        <div className="h-1.5 w-24 gold-gradient mx-auto mb-8 rounded-full"></div>
        <p className="text-xl text-slate-700 dark:text-slate-300 leading-relaxed italic font-display">
          "Problemas jurídicos mal geridos podem afetar seu patrimônio, sua família e sua paz de espírito. Atuamos com firmeza e estratégia para garantir que seus direitos sejam preservados com a máxima técnica e humanidade."
        </p>
      </div>
    </section>
  );
}
