import React from 'react';
import { Star } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const testimonials = [
  {
    text: "Dra. Caroline foi essencial no meu processo de divórcio. Atendimento humano e muito técnica, me senti segura o tempo todo.",
    author: "Mariana S., Empresária"
  },
  {
    text: "Excelente consultoria para minha empresa. Resolvemos questões trabalhistas que se arrastavam há anos de forma muito estratégica.",
    author: "Roberto F., Diretor Comercial"
  },
  {
    text: "Consegui minha aposentadoria de forma muito mais rápida do que esperava. Recomendo muito o serviço previdenciário.",
    author: "João P., Aposentado"
  }
];

export default function Testimonials() {
  const ref = useReveal();

  return (
    <section className="py-24 bg-background-light dark:bg-background-dark" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 text-center mb-16 reveal fade-up" style={{ animationDuration: '0.7s' }}>
        <h2 className="font-serif text-4xl font-bold text-primary dark:text-white">O que dizem os clientes</h2>
      </div>
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 reveal fade-up"
            style={{ animationDuration: '0.6s', animationDelay: `${0.15 * index}s` }}
          >
            <div className="flex text-gold mb-4 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <p className="text-slate-600 dark:text-slate-400 italic mb-6 font-display">"{item.text}"</p>
            <div className="font-bold text-primary dark:text-white font-display">— {item.author}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
