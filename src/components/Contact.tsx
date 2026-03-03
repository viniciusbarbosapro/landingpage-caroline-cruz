import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const ref = useReveal();

  return (
    <section id="contato" className="py-24 bg-primary dark:bg-slate-950 text-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-10 reveal fade-left" style={{ animationDuration: '0.8s' }}>
          <h2 className="font-serif text-4xl font-bold italic text-gold">Vamos conversar sobre sua situação jurídica?</h2>
          <p className="text-white/70 text-lg font-display">Preencha o formulário ao lado e nossa equipe entrará em contato para agendar uma consultoria.</p>
          <div className="space-y-6 font-display">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full gold-gradient flex items-center justify-center">
                <Mail className="text-white w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase text-gold font-bold">E-mail</p>
                <p className="text-lg">carolinecruzsantos.adv@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full gold-gradient flex items-center justify-center">
                <Phone className="text-white w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase text-gold font-bold">Telefone / WhatsApp</p>
                <p className="text-lg">(71) 99347-6306</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full gold-gradient flex items-center justify-center">
                <MapPin className="text-white w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase text-gold font-bold">Localização</p>
                <p className="text-lg">Salvador, Bahia</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-2xl text-slate-900 reveal fade-right" style={{ animationDuration: '0.8s', animationDelay: '0.2s' }}>
          <form className="space-y-6 font-display">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Nome Completo</label>
              <input className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all" type="text" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">WhatsApp</label>
                <input className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all" type="tel" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Interesse</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all">
                  <option>Cível</option>
                  <option>Família</option>
                  <option>Trabalhista</option>
                  <option>Empresarial</option>
                  <option>Outros</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Mensagem</label>
              <textarea className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all" rows={4}></textarea>
            </div>
            <button className="w-full py-4 gold-gradient text-white rounded-xl font-black text-lg shadow-xl hover:opacity-95 transition-opacity cursor-pointer" type="submit">Enviar Solicitação</button>
          </form>
        </div>
      </div>
    </section>
  );
}
