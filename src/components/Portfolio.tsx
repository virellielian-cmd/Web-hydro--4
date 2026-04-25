import React from 'react';
import { motion } from 'motion/react';
import { Camera, ChevronRight, Phone } from 'lucide-react';

const realizations = [
  {
    id: '1',
    title: 'Modernizacja instalacji wod-kan',
    descriptionBefore: 'Stara nieszczelna instalacja stalowa w kamienicy na Jeżycach.',
    descriptionAfter: 'Kompletna wymiana na system Alupex z nowymi podejściami pod armaturę.',
    category: 'Instalacje',
    image: '/images/realizations/plumbing_pipes_alupex_1777068007698.png'
  },
  {
    id: '2',
    title: 'Montaż kotła gazowego dwufunkcyjnego',
    descriptionBefore: 'Przestarzały piec o niskiej wydajności wymagający naprawy.',
    descriptionAfter: 'Instalacja nowoczesnego kotła kondensacyjnego z pełną regulacją gazu.',
    category: 'Gaz / Grzewcze',
    image: '/images/realizations/gas_boiler_1777068022830.png'
  },
  {
    id: '3',
    title: 'Biały montaż łazienki - Wilda',
    descriptionBefore: 'Stan deweloperski przygotowany pod wykończenie instalacyjne.',
    descriptionAfter: 'Montaż kabiny, toalety podtynkowej i armatury łazienkowej.',
    category: 'Wykończenia',
    image: '/images/realizations/bathroom_toilet_shower_1777068035978.png'
  },
  {
    id: '4',
    title: 'Naprawa pękniętej rury głównej',
    descriptionBefore: 'Nagły wyciek w piwnicy budynku wielorodzinnego, zalanie pomieszczeń.',
    descriptionAfter: 'Szybkie uszczelnienie, wymiana uszkodzonego odcinka pionu, próba szczelności.',
    category: 'Pogotowie',
    image: '/images/realizations/main_pipe_repair_1777068049999.png'
  },
  {
    id: '5',
    title: 'Ogrzewanie podłogowe w domu',
    descriptionBefore: 'Inwestycja w stanie surowym, przygotowanie pod posadzki.',
    descriptionAfter: 'Rozłożenie izolacji i rur systemu Tece w salonie i kuchni (60m2).',
    category: 'Grzewcze',
    image: '/images/realizations/underfloor_heating_1777068063590.png'
  },
  {
    id: '6',
    title: 'Montaż stacji uzdatniania wody',
    descriptionBefore: 'Bardzo twarda woda powodująca osady w nowym kotle i armaturze.',
    descriptionAfter: 'Instalacja zmiękczacza na wejściu wody do budynku, regulacja parametrów.',
    category: 'Instalacje',
    image: '/images/realizations/water_softener_1777068076318.png'
  }
];

interface PortfolioProps {
  onOpenGallery: () => void;
}

export default function Portfolio({ onOpenGallery }: PortfolioProps) {
  return (
    <section id="realizacje" className="section-padding bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-block bg-primary/5 text-primary px-4 py-1 rounded-full font-bold text-xs uppercase tracking-widest mb-4">
              Nasze Prace
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6">
              Zobacz realne efekty <br />
              <span className="text-secondary">naszych usług hydraulicznych</span>
            </h2>
            <p className="text-lg text-text-muted">
              Prezentujemy wybrane realizacje z Poznania i okolic. Każde zlecenie traktujemy indywidualnie, dbając o trwałość i estetykę wykonania.
            </p>
          </div>
          <a href="tel:+48508261086" className="btn-secondary hidden md:flex">
            Masz podobny problem? ZadZwoń <Phone size={18} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {realizations.slice(0, 3).map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col bg-bg-light rounded-3xl overflow-hidden border border-border-soft hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-[10px] font-bold text-primary uppercase tracking-widest shadow-sm">
                  {item.category}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-primary mb-6 group-hover:text-secondary transition-colors">
                  {item.title}
                </h3>
                
                <div className="space-y-4 mb-8">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-text-muted mb-1 tracking-tighter">Przed realizacją</div>
                    <p className="text-sm text-text-muted italic">{item.descriptionBefore}</p>
                  </div>
                  <div className="h-px bg-border-soft/60" />
                  <div>
                    <div className="text-[10px] uppercase font-bold text-secondary mb-1 tracking-tighter">Po realizacji</div>
                    <p className="text-sm text-text-dark font-medium">{item.descriptionAfter}</p>
                  </div>
                </div>

                <div className="mt-auto pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-primary/40">
                    <Camera size={16} />
                    <span className="text-[10px] font-bold">REALNE ZDJĘCIE</span>
                  </div>
                  <a href="#kontakt" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                    <ChevronRight size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Link to full gallery */}
        <div className="mt-16 text-center">
          <button 
            onClick={onOpenGallery}
            className="group relative inline-flex items-center gap-3 bg-bg-light hover:bg-white border-2 border-dashed border-border-soft hover:border-primary/30 rounded-2xl p-8 md:p-12 text-center transition-all duration-300 hover:shadow-xl w-full max-w-3xl mx-auto overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="flex-1 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
              <div className="flex items-center gap-6 text-left">
                <div className="w-16 h-16 bg-primary/5 group-hover:bg-primary/10 rounded-full flex items-center justify-center text-primary transition-colors flex-shrink-0">
                  <Camera size={28} />
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">Zobacz pełną galerię realizacji</h4>
                  <p className="text-text-muted text-sm md:text-base">
                    Kliknij tutaj, aby zobaczyć więcej naszych prac – od drobnych napraw po kompleksowe instalacje.
                  </p>
                </div>
              </div>
              <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors flex-shrink-0">
                <ChevronRight size={24} className="ml-1" />
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
