import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const faqs = [
  {
    question: "Como funciona a primeira consulta?",
    answer: "A consulta inicial serve para analisarmos seu caso detalhadamente, identificarmos os riscos e traçarmos as melhores estratégias jurídicas. Pode ser realizada presencialmente ou por vídeo."
  },
  {
    question: "Quais documentos preciso levar?",
    answer: "Depende da área de atuação. Geralmente RG, CPF, comprovante de residência e documentos específicos relacionados ao seu caso (contratos, certidões, CTPS, etc.)."
  },
  {
    question: "O atendimento é sigiloso?",
    answer: "Sim. O sigilo profissional é um dever ético absoluto da advocacia, garantindo que todas as suas informações e documentos estejam protegidos."
  },
  {
    question: "Vocês atendem em todo o estado da Bahia?",
    answer: "Sim, realizamos atendimentos presenciais em Salvador e Região Metropolitana, além de atendimento digital para todo o estado e país."
  },
  {
    question: "Quais são as formas de pagamento?",
    answer: "Aceitamos diversas formas de pagamento, incluindo parcelamento no cartão de crédito, PIX e boleto bancário, conforme o tipo de contrato."
  },
  {
    question: "Quanto tempo dura um processo?",
    answer: "O tempo varia conforme a complexidade da causa e a agilidade do judiciário. No entanto, buscamos sempre soluções extrajudiciais para acelerar o resultado."
  }
];

export default function FAQ() {
  const ref = useReveal();

  return (
    <section className="py-24 bg-white dark:bg-background-dark" ref={ref}>
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="font-serif text-3xl font-bold text-primary dark:text-white text-center mb-12 reveal fade-up" style={{ animationDuration: '0.7s' }}>Perguntas Frequentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group p-6 rounded-xl border border-slate-100 dark:border-slate-800 bg-background-light/50 dark:bg-slate-900/30 cursor-pointer reveal fade-up"
              style={{ animationDuration: '0.5s', animationDelay: `${0.1 * index}s` }}
            >
              <summary className="flex justify-between items-center font-bold text-primary dark:text-white list-none font-display">
                {faq.question}
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-display">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
