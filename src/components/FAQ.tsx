import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'W jakich dzielnicach Poznania dojeżdżacie do awarii?',
    answer: 'Obsługujemy cały Poznań, w tym Wildę (gdzie mamy siedzibę), Grunwald, Jeżyce, Winogrady, Rataje, Piątkowo, Górczyn czy Świerczewo. Dojeżdżamy również do okolicznych miejscowości w promieniu ok. 30 km (Luboń, Komorniki, Swarzędz, Suchy Las itp.).'
  },
  {
    question: 'Czy pracujecie w weekendy i święta w przypadku nagłych awarii?',
    answer: 'Tak, nasza strona deklaruje obsługę nagłych zgłoszeń również w nocy, w weekendy oraz w święta. Rozumiemy, że pęknięta rura nie może czekać do poniedziałku.'
  },
  {
    question: 'Czy można uzyskać wycenę usługi przed rozpoczęciem prac?',
    answer: 'Oczywiście. Stosujemy indywidualną wycenę zależną od zakresu prac, czasu trwania, zużytych materiałów oraz odległości. Zawsze staramy się podać szacunkowy koszt przed przystąpieniem do naprawy.'
  },
  {
    question: 'Jakie technologie i systemy instalacyjne wykorzystujecie?',
    answer: 'Pracujemy na nowoczesnych systemach takich jak Alupex, Tece, Wavin, Comap czy Rehau. Wykonujemy instalacje wodne w technologiach zaciskanych i zaprasowywanych, ale serwisujemy również stare instalacje stalowe.'
  },
  {
    question: 'Jak szybko można umówić termin na standardową usługę (np. montaż umywalki)?',
    answer: 'Staramy się zapewniać krótkie terminy. Często drobne naprawy możemy zrealizować w ciągu 24-48h, a pilne awarie obsługujemy poza kolejnością.'
  },
  {
    question: 'Czy posiadasz uprawnienia do pracy z instalacjami gazowymi?',
    answer: 'Tak, Robert Kozka posiada pełne uprawnienia instalatorskie zdobyte w 1989 roku, w tym uprawnienia gazowe. Zajmujemy się montażem kuchenek, wykrywaniem nieszczelności oraz naprawą junkersów.'
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const topFaqs = faqs.slice(0, 3);
  const restFaqs = faqs.slice(3);

  const FaqCard = ({ faq, index }: { faq: typeof faqs[0], index: number }) => (
    <div 
      className={`rounded-2xl border transition-all duration-300 ${
        activeIndex === index 
          ? 'border-secondary bg-white shadow-lg' 
          : 'border-border-soft bg-white/50 hover:bg-white'
      }`}
    >
      <button
        className="w-full text-left p-6 flex items-center justify-between gap-4 focus:outline-none"
        onClick={() => setActiveIndex(activeIndex === index ? null : index)}
      >
        <div className="flex items-center gap-4">
          <div className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
            activeIndex === index ? 'bg-secondary text-white' : 'bg-primary/5 text-primary'
          }`}>
            <HelpCircle size={20} />
          </div>
          <span className="text-lg font-bold text-primary leading-tight">
            {faq.question}
          </span>
        </div>
        <div className={`shrink-0 transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`}>
          <ChevronDown size={24} className={activeIndex === index ? 'text-secondary' : 'text-text-muted'} />
        </div>
      </button>
      
      <AnimatePresence>
        {activeIndex === index && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 text-text-muted leading-relaxed font-medium">
              <div className="h-px bg-border-soft mb-4" />
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <section id="faq" className="section-padding bg-bg-light">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/5 text-primary px-4 py-1 rounded-full font-bold text-xs uppercase tracking-widest mb-4">
            Masz pytania?
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6">
            Najczęściej zadawane pytania <br />
            <span className="text-secondary">od naszych klientów</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Top 3 FAQs */}
          <div className="space-y-4">
            {topFaqs.map((faq, index) => (
              <FaqCard key={index} faq={faq} index={index} />
            ))}
          </div>

          {/* Rest of FAQs with fade overlay */}
          <div className="relative mt-4">
            {!showAll && (
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-bg-light via-bg-light/90 to-transparent flex items-end justify-center pb-4 pointer-events-none">
                <button 
                  onClick={() => setShowAll(true)}
                  className="btn-secondary shadow-2xl pointer-events-auto flex items-center gap-2"
                >
                  Rozwiń resztę pytań <ChevronDown size={18} />
                </button>
              </div>
            )}
            
            <motion.div 
              animate={{ height: showAll ? 'auto' : '100px' }}
              initial={false}
              className="overflow-hidden"
            >
              <div className="space-y-4 pt-8">
                {showAll && (
                  <div className="text-center mb-6">
                    <span className="text-sm font-bold text-text-muted uppercase tracking-widest">Pozostałe pytania</span>
                  </div>
                )}
                {restFaqs.map((faq, idx) => (
                  <FaqCard key={idx + 3} faq={faq} index={idx + 3} />
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-text-muted mb-4 font-semibold italic">Nie znalazłeś odpowiedzi na swoje pytanie?</p>
          <a href="#kontakt" className="text-primary font-bold hover:text-secondary underline underline-offset-4 decoration-2">
            Napisz do nas bezpośrednio lub zadzwoń
          </a>
        </div>
      </div>
    </section>
  );
}
