import React from 'react';
import { motion } from 'motion/react';
import { Phone, ShieldCheck, Clock, CheckCircle2, Waves } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden bg-bg-light">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-accent-water/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-10 w-full max-w-[300px] flex items-center justify-center lg:justify-start"
            >
              <img 
                src="/images/logo3.png" 
                alt="HydroGaz24 Logo"
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-light-blue/30 px-4 py-2 rounded-full text-primary font-bold text-xs uppercase tracking-wider mb-6"
            >
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
              Obsługa awarii Poznań i okolice do 30km
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
              className="flex flex-col items-center lg:items-start"
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-primary leading-[1.05] mb-2 tracking-tighter uppercase">
                Hydraulik Poznań
              </h1>
              <div className="text-2xl md:text-3xl text-secondary font-serif italic mb-6 tracking-wide">
                Szybko, Fachowo, Uczciwie.
              </div>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="text-lg md:text-xl text-text-muted mb-10 max-w-xl leading-relaxed"
            >
              Rozwiązujemy problemy z instalacjami wod-kan, gazowymi i CO od 1989 roku. 
              Wycena przed rozpoczęciem prac — bez ukrytych kosztów.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <a href="tel:+48508261086" className="btn-primary text-lg px-10 shadow-lg shadow-primary/20">
                <Phone size={24} />
                Zadzwoń teraz
              </a>
              <a href="#kontakt" className="btn-secondary text-lg px-10">
                Zgłoś awarię
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.2 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {[
                { value: '35 lat', label: 'doświadczenia' },
                { value: '24/7', label: 'Pomoc w awariach' },
                { value: 'Gwarancja', label: 'na wykonanie' },
              ].map((item, idx) => (
                <div key={idx} className="card-styled p-5 flex flex-col items-center lg:items-start gap-1">
                  <span className="text-secondary font-extrabold text-2xl leading-none">{item.value}</span>
                  <span className="text-[10px] text-text-muted uppercase font-bold tracking-widest leading-none">{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] lg:aspect-square">
               <img 
                src="/images/hero_plumber_1777070485127.png" 
                alt="Hydraulik przy pracy - HydroGaz24 Poznań" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent pointer-events-none" />
            </div>
            
            {/* Trust tag overlay */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden md:block border border-border-soft max-w-[240px]">
              <div className="flex items-center gap-4 mb-2">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-secondary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                      JK
                    </div>
                  ))}
                </div>
                <div className="text-xs font-bold text-text-dark">Opinia: 5/5</div>
              </div>
              <p className="text-xs text-text-muted italic">"Super sprawna obsługa, nawet w święta! Polecam... fachowiec podjął się pracy z samego rana."</p>
              <div className="text-[10px] font-bold text-primary mt-2 uppercase tracking-tighter">— Krzysztof Domagała</div>
            </div>
            
            {/* Background elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary/20 rounded-full blur-2xl z-0" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
