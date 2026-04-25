import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useAnimationFrame } from 'motion/react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

const reviews = [
  {
    id: '1',
    name: 'Krzysztof Domagała',
    location: 'Poznań',
    initials: 'KD',
    rating: 5,
    text: 'Super sprawna obsługa, nawet w święta! Polecam. Po pierwsze fachowiec podjął się pracy w Wielką Sobotę z samego rana... pracę wykonał tak szybko, że zanim zdążyłem zaparzyć kawę już było po temacie. Cena nie wygórowana (biorąc pod uwagę święta), profesjonalnie ogarnięte.',
    tags: ['Bojler', 'Nagła awaria']
  },
  {
    id: '2',
    name: 'Marek Wiśniewski',
    location: 'Luboń',
    initials: 'MW',
    rating: 5,
    text: 'Pan Robert to fachowiec z prawdziwego zdarzenia. Wymiana całej instalacji w starym domu poszła sprawnie, bez zbędnego bałaganu. Widać ogromne doświadczenie. Polecam każdemu, kto szuka uczciwego hydraulika.',
    tags: ['Instalacja wod-kan', 'Modernizacja']
  },
  {
    id: '3',
    name: 'Anna Stępień',
    location: 'Poznań - Rataje',
    initials: 'AS',
    rating: 5,
    text: 'Szybki dojazd do zapchanego zlewu wieczorem. Pan Robert przyjechał z odpowiednim sprzętem, udrożnił odpływ w 20 minut i jeszcze podpowiedział jak dbać o rury. Bardzo kulturalny człowiek.',
    tags: ['Udrażnianie rur', 'Szybki dojazd']
  },
  {
    id: '4',
    name: 'Jan Kowalski',
    location: 'Swarzędz',
    initials: 'JK',
    rating: 5,
    text: 'Montaż kotła gazowego wykonany bardzo profesjonalnie. Wszystko szczelne, sprawdzone detektorem. Pomoc przy dokumentach do gazowni również nieoceniona. Bardzo polecam współpracę.',
    tags: ['Kocioł gazowy', 'Uprawnienia']
  },
  {
    id: '5',
    name: 'Piotr Nowak',
    location: 'Poznań - Grunwald',
    initials: 'PN',
    rating: 5,
    text: 'Przeróbka instalacji pod nową kuchnię zrobiona w jeden dzień. Czysto, sprawnie i w rozsądnej cenie. Fachowiec Godny polecenia!',
    tags: ['Przeróbki', 'Kuchnia']
  }
];

export default function Reviews() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Triple the reviews so we always have a buffer for seamless looping
  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  const x = useMotionValue(0);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        // Divide by 3 because we duplicated the array 3 times
        setContentWidth(containerRef.current.scrollWidth / 3);
      }
    };
    
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useAnimationFrame((time, delta) => {
    if (!contentWidth) return;
    if (isHovered || isDragging) return;

    const speed = 0.05; // pixels per ms
    const moveBy = speed * delta;
    let newX = x.get() - moveBy;

    if (newX <= -contentWidth) {
      newX += contentWidth;
    }
    
    x.set(newX);
  });

  useEffect(() => {
    if (!contentWidth) return;
    
    const unsubscribe = x.on("change", (latest) => {
      if (isDragging) {
        if (latest <= -contentWidth) {
          x.set(latest + contentWidth);
        } else if (latest > 0) {
          x.set(latest - contentWidth);
        }
      }
    });
    
    return unsubscribe;
  }, [contentWidth, isDragging, x]);

  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      {/* Abstract background elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl pointer-events-none -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl pointer-events-none -ml-24 -mb-24" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 mb-12">
        <div className="text-center">
          <div className="inline-block bg-white/10 text-white px-4 py-1 rounded-full font-bold text-xs uppercase tracking-widest mb-4">
            Opinie Klientów
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
            Zaufanie budowane <br />
            <span className="text-light-blue">przez lata rzetelnej pracy</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto font-medium">
             Poznaj historie osób, które zaufały HydroGaz24. Płynnie przewijana lista zadowolonych klientów.
          </p>
        </div>
      </div>

      {/* Smooth Scrolling Ticker */}
      <div className="relative w-full overflow-hidden py-10 cursor-grab active:cursor-grabbing">
        <motion.div 
          ref={containerRef}
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -contentWidth * 2, right: contentWidth }}
          dragElastic={0}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
          className="flex whitespace-nowrap gap-12 w-max"
        >
          {duplicatedReviews.map((review, idx) => (
            <div
              key={`${review.id}-${idx}`}
              className="inline-block w-[350px] md:w-[450px] whitespace-normal"
            >
              <div className="bg-white rounded-[2rem] p-8 shadow-xl h-full flex flex-col border border-border-soft/50">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, s) => (
                    <Star key={s} size={18} fill="#FACC15" className="text-yellow-400" />
                  ))}
                </div>
                
                <div className="relative mb-6">
                  <Quote size={24} className="text-secondary/20 absolute -top-2 -left-2" fill="currentColor" />
                  <p className="text-text-dark font-medium leading-relaxed italic z-10 relative pl-4">
                    {review.text}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-border-soft pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-bg-light rounded-full flex items-center justify-center font-extrabold text-primary text-sm">
                      {review.initials}
                    </div>
                    <div>
                      <div className="font-bold text-primary text-sm leading-tight">{review.name}</div>
                      <div className="text-[10px] text-text-muted font-bold uppercase tracking-wider">{review.location}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 justify-end max-w-[150px]">
                    {review.tags.slice(0, 1).map((tag, tIdx) => (
                      <span key={tIdx} className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-1 rounded-md flex items-center gap-1">
                        <CheckCircle2 size={10} /> {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="container mx-auto px-4 text-center mt-8">
        <p className="text-white/40 text-xs font-semibold uppercase tracking-widest animate-pulse">
           Przesuń, aby przewinąć
        </p>
      </div>
    </section>
  );
}

