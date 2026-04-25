import React, { useRef, useEffect, useState } from 'react';
import { motion, animate, useInView } from 'motion/react';
import { Shield, Award, Users, CheckCircle } from 'lucide-react';

function AnimatedCounter({ from, to, duration = 2, suffix = '' }: { from: number, to: number, duration?: number, suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration,
        onUpdate(v) {
          setValue(Math.round(v));
        }
      });
      return controls.stop;
    }
  }, [from, to, duration, isInView]);

  return <span ref={ref}>{value}{suffix}</span>;
}

export default function About() {
  const stats = [
    { label: 'Rok założenia', value: 1989, from: 1950, isNumber: true, suffix: '' },
    { label: 'Lata doświadczenia', value: 35, from: 0, isNumber: true, suffix: '+' },
    { label: 'Zadowolonych klientów', value: 5000, from: 0, isNumber: true, suffix: '+' },
    { label: 'Certyfikaty', value: 'PL/Gaz', isNumber: false },
  ];

  return (
    <section id="o-firmie" className="section-padding bg-bg-light overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="/images/about_plumber_1777070500119.png" 
                alt="Hydraulik instalacje - HydroGaz24 Robert Kozka" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
            
            <div className="absolute bottom-8 -right-8 bg-white/85 backdrop-blur-xl p-5 rounded-2xl shadow-2xl z-20 hidden xl:block border border-white/60">
              <div className="flex flex-col gap-4">
                {[
                  { icon: <Award className="text-secondary" size={20} />, title: 'Uprawnienia od 1989' },
                  { icon: <Shield className="text-secondary" size={20} />, title: 'Ubezpieczenie OC' },
                  { icon: <Users className="text-secondary" size={20} />, title: 'Firma rodzinna' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/90 shadow-sm rounded-lg flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="font-bold text-sm text-primary">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 bg-primary/5 text-primary px-4 py-1 rounded-full font-bold text-xs uppercase tracking-widest mb-4">
              Poznaj naszą historię
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-8">
              Fachowa wiedza <br />
              <span className="text-secondary">przekazywana z pokolenia na pokolenie</span>
            </h2>
            
            <div className="space-y-6 text-lg text-text-muted leading-relaxed">
              <p>
                Nazywam się <span className="font-bold text-text-dark">Robert Kozka</span> i prowadzę firmę HydroGaz24 od 1989 roku. Uprawnienia instalatorskie zdobyłem ponad 30 lat temu, kontynuując rodzinną tradycję — zawodu uczyłem się od ojca, który również był uznanym hydraulikiem.
              </p>
              <p>
                Dziś łączę wieloletnią wiedzę o starych instalacjach z nowoczesnymi technologiami (<span className="font-semibold italic">Alupex, Tece, Wavin</span>). Specjalizuję się w instalacjach wodno-kanalizacyjnych, gazowych oraz grzewczych na terenie Poznania i okolic.
              </p>
              <p>
                Moja siedziba mieści się na poznańskiej <span className="font-bold text-text-dark">Wildzie</span>, co pozwala mi na błyskawiczny dojazd do zgłoszeń z centrum i okolicznych dzielnic. Stawiam na uczciwość, porządek po pracy i indywidualną wycenę zależną od realnego zakresu robót.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center lg:text-left">
                  <div className="text-3xl font-extrabold text-primary mb-1">
                    {stat.isNumber ? (
                      <AnimatedCounter from={stat.from!} to={stat.value as number} suffix={stat.suffix} />
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="text-xs font-bold text-text-muted uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-white rounded-2xl border border-border-soft inline-flex items-center gap-6">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-secondary" />
                <span className="font-bold text-primary">Solidne narzędzia</span>
              </div>
              <div className="h-6 w-px bg-border-soft hidden sm:block" />
              <div className="flex items-center gap-2">
                <CheckCircle className="text-secondary" />
                <span className="font-bold text-primary">Czyste wykonanie</span>
              </div>
              <div className="h-6 w-px bg-border-soft hidden sm:block" />
              <div className="flex items-center gap-2">
                <CheckCircle className="text-secondary" />
                <span className="font-bold text-primary">Szybkie terminy</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
