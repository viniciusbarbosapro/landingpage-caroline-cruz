import React from 'react';
import { Gavel, Users, ShoppingBag, Briefcase, Wallet, Building2, Building } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const specialties = [
  {
    icon: Gavel,
    title: "Direito Cível",
    description: "Atuação em contratos, responsabilidade civil e litígios de propriedade com foco em proteção patrimonial."
  },
  {
    icon: Users,
    title: "Direito de Família",
    description: "Divórcios, guarda, pensão alimentícia e sucessões tratados com a sensibilidade e técnica necessárias."
  },
  {
    icon: ShoppingBag,
    title: "Consumidor",
    description: "Defesa contra práticas abusivas, danos morais e materiais em relações de consumo complexas."
  },
  {
    icon: Briefcase,
    title: "Trabalhista",
    description: "Assessoria tanto para empregadores quanto empregados em litígios e compliance laboral."
  },
  {
    icon: Wallet,
    title: "Previdenciário",
    description: "Planejamento e concessão de benefícios, aposentadorias e revisões junto ao INSS."
  },
  {
    icon: Building2,
    title: "Administrativo",
    description: "Defesa em processos administrativos, concursos públicos e relações com o poder público."
  },
  {
    icon: Building,
    title: "Direito Empresarial",
    description: "Consultoria jurídica preventiva, estruturação de contratos e defesa de interesses societários para o crescimento seguro do seu negócio.",
    span: "lg:col-span-2"
  }
];

export default function Specialization() {
  const ref = useReveal();

  return (
    <section id="especialidades" className="py-24 bg-white dark:bg-background-dark" ref={ref}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 reveal fade-up" style={{ animationDuration: '0.7s' }}>
          <h2 className="text-sm font-bold text-gold uppercase tracking-[0.3em] mb-4 font-display">Áreas de Atuação</h2>
          <h3 className="font-serif text-4xl font-bold text-primary dark:text-white">Expertise em Múltiplas Vertentes</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((item, index) => (
            <div
              key={index}
              className={`p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-background-light/30 dark:bg-slate-900/40 hover:border-gold/50 transition-all group reveal fade-up ${item.span || ''}`}
              style={{ animationDuration: '0.6s', animationDelay: `${0.1 * index}s` }}
            >
              <item.icon className="w-10 h-10 text-gold mb-6 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold text-primary dark:text-white mb-3 font-display">{item.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-display">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
