import React from 'react';
import { Scale, Calendar, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="text-primary dark:text-gold">
              <Scale className="w-10 h-10" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight leading-none text-primary dark:text-white uppercase font-display">Caroline Oliveira</span>
              <span className="text-[10px] tracking-[0.2em] font-medium text-gold uppercase font-display">Advocacia & Consultoria</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-sm font-semibold hover:text-gold transition-colors font-display text-white">Início</a>
            <a href="#especialidades" className="text-sm font-semibold hover:text-gold transition-colors font-display text-white">Especialidades</a>
            <a href="#sobre" className="text-sm font-semibold hover:text-gold transition-colors font-display text-white">Sobre</a>
            <a href="#contato" className="text-sm font-semibold hover:text-gold transition-colors font-display text-white">Contato</a>
            <a href="https://wa.me/5571993476306" target="_blank" rel="noopener noreferrer" className="gold-gradient text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-lg hover:opacity-90 transition-all flex items-center gap-2 font-display cursor-pointer">
              <Calendar className="w-4 h-4" />
              Agendar Consultoria
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary dark:text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-background-dark border-b border-slate-200 dark:border-slate-800">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <a href="#inicio" className="block px-3 py-2 text-base font-medium text-white hover:text-gold font-display">Início</a>
            <a href="#especialidades" className="block px-3 py-2 text-base font-medium text-white hover:text-gold font-display">Especialidades</a>
            <a href="#sobre" className="block px-3 py-2 text-base font-medium text-white hover:text-gold font-display">Sobre</a>
            <a href="#contato" className="block px-3 py-2 text-base font-medium text-white hover:text-gold font-display">Contato</a>
            <a href="https://wa.me/5571993476306" target="_blank" rel="noopener noreferrer" className="w-full mt-4 gold-gradient text-white px-6 py-3 rounded-lg text-sm font-bold shadow-lg flex items-center justify-center gap-2 font-display">
              <Calendar className="w-4 h-4" />
              Agendar Consultoria
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
