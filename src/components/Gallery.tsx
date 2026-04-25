import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, ChevronLeft, X } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

// Use the first 6 from the existing, plus 3 new ones to make 9
const galleryItems = [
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
  },
  {
    id: '7',
    title: 'Wymiana grzejników',
    descriptionBefore: 'Stare, nieszczelne grzejniki żeliwne bez możliwości regulacji.',
    descriptionAfter: 'Montaż nowoczesnych grzejników panelowych przy napełnionej instalacji CO.',
    category: 'Grzewcze',
    image: '/images/realizations/panel_radiator_1777068088199.png'
  },
  {
    id: '8',
    title: 'Montaż kabiny prysznicowej',
    descriptionBefore: 'Przeciekająca, stara kabina w łazience w bloku z wielkiej płyty.',
    descriptionAfter: 'Profesjonalny demontaż i montaż nowej kabiny z dokładnym uszczelnieniem.',
    category: 'Wykończenia',
    image: '/images/realizations/shower_faucet_1777068101741.png'
  },
  {
    id: '9',
    title: 'Instalacja gazowa - kuchnia',
    descriptionBefore: 'Konieczność podłączenia płyty gazowej z zachowaniem rygorów bezpieczeństwa.',
    descriptionAfter: 'Wykrywanie nieszczelności i bezpieczne podłączenie urządzenia przez uprawnionego instalatora.',
    category: 'Gaz / Instalacje',
    image: '/images/realizations/gas_cooktop_1777068116163.png'
  }
];

interface GalleryProps {
  onBack: () => void;
}

export default function Gallery({ onBack }: GalleryProps) {
  const [selectedItem, setSelectedItem] = useState<typeof galleryItems[0] | null>(null);

  // Scroll to top when mounting
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-bg-light flex flex-col">
      <Header onNavigateHome={onBack} />
      
      <main className="flex-grow pt-24 pb-16">
        <section className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
            <div>
              <button 
                onClick={onBack}
                className="flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors mb-6"
              >
                <ChevronLeft size={20} />
                Powrót do strony głównej
              </button>
              <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">
                Galeria <span className="text-secondary">Realizacji</span>
              </h1>
              <p className="text-lg text-text-muted max-w-2xl">
                Zobacz nasze dotychczasowe realizacje. Każde zlecenie, od drobnej awarii po kompleksową instalację, wykonujemy z najwyższą starannością.
              </p>
            </div>
            <a href="tel:+48508261086" className="btn-primary">
              Zamów usługi hydraulika
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {galleryItems.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-border-soft hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-[10px] font-bold text-primary uppercase tracking-widest shadow-sm">
                    {item.category}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-primary mb-4">
                    {item.title}
                  </h3>
                  
                  <div className="space-y-4 mb-4">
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
                  
                  <div className="mt-auto pt-4 flex items-center gap-2 text-primary/40">
                    <Camera size={16} />
                    <span className="text-[10px] font-bold">REALNE ZDJĘCIE</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary/90 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl"
            >
              <div className="md:w-1/2 relative bg-bg-light flex items-center justify-center">
                <img 
                  src={selectedItem.image} 
                  alt={selectedItem.title} 
                  className="w-full h-full object-cover min-h-[300px] md:min-h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 md:w-1/2 flex flex-col relative">
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-bg-light rounded-full flex items-center justify-center text-text-muted hover:text-primary hover:bg-border-soft transition-colors z-10"
                >
                  <X size={24} />
                </button>
                <div className="inline-block bg-primary/5 text-primary px-3 py-1 rounded-md font-bold text-[10px] uppercase tracking-widest mb-4 w-max">
                  {selectedItem.category}
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-primary mb-6">
                  {selectedItem.title}
                </h3>
                
                <div className="space-y-6 flex-grow mt-4">
                  <div className="bg-bg-light p-5 rounded-2xl border border-border-soft">
                    <div className="text-[10px] uppercase font-bold text-text-muted mb-2 tracking-widest">Stan przed realizacją</div>
                    <p className="text-sm md:text-base text-text-muted italic leading-relaxed">{selectedItem.descriptionBefore}</p>
                  </div>
                  <div className="bg-secondary/5 p-5 rounded-2xl border border-secondary/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
                    <div className="text-[10px] uppercase font-bold text-secondary mb-2 tracking-widest relative z-10">Efekt po realizacji</div>
                    <p className="text-sm md:text-base text-text-dark font-medium leading-relaxed relative z-10">{selectedItem.descriptionAfter}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
