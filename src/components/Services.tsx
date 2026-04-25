import React from 'react';
import { motion } from 'motion/react';
import { 
  Droplet, 
  Flame, 
  Wind, 
  Wrench, 
  Bath, 
  Pipette, 
  AlertTriangle, 
  Search,
  Hammer,
  Settings
} from 'lucide-react';

const services = [
  {
    title: 'Instalacje Wod-Kan',
    description: 'Montaż nowej i wymiana starej instalacji wodnej i kanalizacyjnej w systemach Alupex i Tece.',
    icon: <Droplet size={32} />,
    problem: 'Zły stan rur lub remont'
  },
  {
    title: 'Instalacje Grzewcze',
    description: 'Montaż kotłów gazowych, ogrzewania podłogowego oraz wymiana grzejników przy napełnionej instalacji.',
    icon: <Flame size={32} />,
    problem: 'Modernizacja ogrzewania'
  },
  {
    title: 'Instalacje Gazowe',
    description: 'Montaż kuchenek, płyt gazowych, wykrywanie nieszczelności oraz serwis podgrzewaczy wody.',
    icon: <Wind size={32} />,
    problem: 'Przegląd lub nieszczelność'
  },
  {
    title: 'Pogotowie Hydrauliczne',
    description: 'Szybkie usuwanie awarii: pęknięte rury, zapchane rury, przecieki i zalania. Dostępność również w weekendy.',
    icon: <AlertTriangle size={32} />,
    problem: 'Nagła awaria / zalanie'
  },
  {
    title: 'Biały Montaż',
    description: 'Profesjonalny montaż kabin prysznicowych, umywalek, toalet, bidetów oraz baterii i syfonów.',
    icon: <Bath size={32} />,
    problem: 'Wykończenie łazienki'
  },
  {
    title: 'Specjalistyczne Naprawy',
    description: 'Naprawa spłuczek podtynkowych, zamrażanie rur, montaż bojlerów i naprawa junkersów.',
    icon: <Settings size={32} />,
    problem: 'Usterka sprzętu / spłuczki'
  }
];

export default function Services() {
  return (
    <section id="uslugi" className="section-padding bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-16">
          <div className="inline-block bg-primary/5 text-primary px-4 py-1 rounded-full font-bold text-xs uppercase tracking-widest mb-4">
            Kompleksowe Usługi
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6">
            Pomagamy w każdej sytuacji <br />
            <span className="text-secondary">od drobnych napraw po duże instalacje</span>
          </h2>
          <p className="text-lg text-text-muted">
            Obsługujemy mieszkania, domy oraz lokale użytkowe w Poznaniu i okolicach. 
            Zawsze klarowna wycena i terminowość.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-2xl border border-border-soft hover:border-secondary hover:shadow-xl transition-all duration-300 bg-white"
            >
              <div className="flex items-start gap-5 mb-5">
                <div className="shrink-0 w-14 h-14 bg-bg-light rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                  {service.icon}
                </div>
                <div className="flex flex-col">
                  <div className="text-[10px] md:text-xs font-bold text-secondary uppercase tracking-tight mb-1">
                    Problem: {service.problem}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-primary group-hover:text-secondary transition-colors leading-tight">
                    {service.title}
                  </h3>
                </div>
              </div>
              <p className="text-text-muted leading-relaxed mb-6">
                {service.description}
              </p>
              <a 
                href="#kontakt" 
                className="inline-flex items-center gap-2 font-bold text-primary group-hover:translate-x-2 transition-transform"
              >
                Zapytaj o tę usługę <ChevronRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 md:p-12 bg-primary rounded-3xl text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 italic">
                „Nie musisz znać fachowych nazw. Wystarczy, że opiszesz co się dzieje lub wyślesz zdjęcie problemu.”
              </h3>
              <p className="text-white/80 font-medium">
                Szybki kontakt telefoniczny to najkrótsza droga do rozwiązania usterki.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <a href="tel:+48508261086" className="bg-white text-primary font-bold py-4 px-10 rounded-xl hover:bg-light-blue transition-colors text-center text-lg">
                Zadzwoń: 508 261 086
              </a>
              <a href="#kontakt" className="bg-white/10 text-white border border-white/20 font-bold py-4 px-10 rounded-xl hover:bg-white/20 transition-colors text-center text-lg">
                Napisz wiadomość
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const ChevronRight = ({ size }: { size: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="lucide lucide-chevron-right"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);
