import React from 'react';
import { Phone, ChevronRight } from 'lucide-react';

export default function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] lg:hidden bg-primary p-3 pb-6 flex gap-3 shadow-[0_-10px_30px_rgba(0,0,0,0.2)]">
      <a 
        href="tel:+48508261086" 
        className="flex-1 bg-white text-primary font-black uppercase text-xs rounded-xl py-4 flex items-center justify-center gap-2"
      >
        <Phone size={18} />
        Zadzwoń: 508 261 086
      </a>
      <a 
        href="#kontakt" 
        className="flex-1 bg-secondary text-white font-black uppercase text-xs rounded-xl py-4 flex items-center justify-center gap-2"
      >
        Wycena <ChevronRight size={18} />
      </a>
    </div>
  );
}
