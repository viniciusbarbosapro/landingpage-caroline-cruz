import React from 'react';
import { BadgeCheck, History, CheckCircle2 } from 'lucide-react';

export default function AuthorityBar() {
  return (
    <section className="bg-primary py-6 border-y border-gold/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center lg:justify-between items-center gap-6 text-white/80 text-sm font-medium font-display">
          <div className="flex items-center gap-2">
            <span className="text-gold font-bold uppercase tracking-tighter">Caroline Oliveira</span>
            <span className="w-1 h-1 bg-gold rounded-full"></span>
            <span>Advogada e Consultoria Jurídica</span>
          </div>
          <div className="flex items-center gap-2">
            <BadgeCheck className="text-gold w-5 h-5" />
            <span>OAB/BA nº [XXXXX]</span>
          </div>
          <div className="flex items-center gap-2">
            <History className="text-gold w-5 h-5" />
            <span>Mais de [X] anos de atuação</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-gold w-5 h-5" />
            <span>[X]+ casos conduzidos com êxito</span>
          </div>
        </div>
      </div>
    </section>
  );
}
