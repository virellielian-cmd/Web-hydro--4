import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, Camera } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    issue: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Dziękujemy! Formularz został wysłany (demo).');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="kontakt" className="section-padding bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/5 text-primary px-4 py-1 rounded-full font-bold text-xs uppercase tracking-widest mb-4">
            Kontakt
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6">
            Umów wizytę lub <br />
            <span className="text-secondary">wyślij zgłoszenie awarii</span>
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Opisz krótko swój problem. Możesz też napisać w jakiej dzielnicy mieszkasz – łatwiej będzie nam zaplanować dojazd.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <div className="space-y-8">
              {[
                { 
                  icon: <Phone size={24} />, 
                  title: 'Zadzwoń do nas', 
                  content: '+48 508 261 086', 
                  sub: 'Dodatkowo: 61 830 03 31',
                  href: 'tel:+48508261086' 
                },
                { 
                  icon: <Mail size={24} />, 
                  title: 'Napisz e-mail', 
                  content: 'kozka63@onet.pl', 
                  sub: 'Odpisujemy w wolnej chwili',
                  href: 'mailto:kozka63@onet.pl' 
                },
                { 
                  icon: <MapPin size={24} />, 
                  title: 'Nasza siedziba', 
                  content: 'ul. Świętej Trójcy 11, Poznań', 
                  sub: 'Wilda — szybki dojazd w okolicy',
                  href: 'https://maps.google.com/?q=Świętej+Trójcy+11,+Poznań' 
                },
                { 
                  icon: <Clock size={24} />, 
                  title: 'Godziny pracy', 
                  content: 'Obsługa nagłych awarii', 
                  sub: 'Dostępni również w weekendy',
                  href: null 
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="w-14 h-14 bg-bg-light rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-xl mb-1">{item.title}</h4>
                    {item.href ? (
                      <a href={item.href} className="text-text-dark font-extrabold text-lg hover:text-secondary transition-colors block leading-tight">
                        {item.content}
                      </a>
                    ) : (
                      <span className="text-text-dark font-extrabold text-lg block leading-tight">{item.content}</span>
                    )}
                    <span className="text-sm text-text-muted font-medium">{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 rounded-3xl bg-light-blue/20 border border-light-blue/30 overflow-hidden relative">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <MapPin size={120} />
               </div>
               <h4 className="text-xl font-bold text-primary mb-2">Obszar działania: Poznań +30km</h4>
               <p className="text-primary/70 text-sm font-medium leading-relaxed">
                 Luboń, Komorniki, Swarzędz, Szczepankowo, Puszczykowo, Czerwonak, Baranowo, Suchy Las, Biedrusko, Murowana Goślina, Przeźmierowo, Kórnik, Dopiewo, Skórzewo, Plewiska, Rokietnica, Mosina i okolice.
               </p>
            </div>
          </div>

          <div>
             <motion.form 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="bg-bg-light p-8 md:p-10 rounded-[2rem] border border-border-soft shadow-xl"
             >
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-primary uppercase tracking-wider ml-1">Imię</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      placeholder="Twoje imię"
                      className="bg-white border border-border-soft rounded-xl py-4 px-5 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all font-medium"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-primary uppercase tracking-wider ml-1">Telefon</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      placeholder="Numer telefonu"
                      className="bg-white border border-border-soft rounded-xl py-4 px-5 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all font-medium"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-primary uppercase tracking-wider ml-1">Lokalizacja</label>
                    <input 
                      type="text" 
                      name="location"
                      placeholder="Miejscowość / Dzielnica"
                      className="bg-white border border-border-soft rounded-xl py-4 px-5 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all font-medium"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-primary uppercase tracking-wider ml-1">Rodzaj problemu</label>
                    <select 
                      name="issue"
                      className="bg-white border border-border-soft rounded-xl py-4 px-5 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all font-medium appearance-none"
                      onChange={handleChange}
                    >
                      <option value="">Wybierz...</option>
                      <option value="awaria">Nagła awaria / Zalanie</option>
                      <option value="wymiana">Wymiana kranu/syfonu</option>
                      <option value="instalacja">Instalacje (remont/budowa)</option>
                      <option value="gaz">Problemy z gazem</option>
                      <option value="inne">Inna sprawa</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2 mb-8">
                  <label className="text-xs font-bold text-primary uppercase tracking-wider ml-1">Opis problemu</label>
                  <textarea 
                    name="message"
                    required
                    rows={4}
                    placeholder="Opisz krótko co się dzieje..."
                    className="bg-white border border-border-soft rounded-xl py-4 px-5 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all font-medium resize-none"
                    onChange={handleChange}
                  />
                </div>

                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-3 p-4 bg-secondary/5 rounded-xl border border-secondary/10">
                    <Camera size={24} className="text-secondary shrink-0" />
                    <p className="text-[11px] text-primary/80 font-semibold leading-snug">
                      Możesz również wysłać zdjęcie problemu bezpośrednio na nasz numer telefonu – to przyspieszy diagnozę!
                    </p>
                  </div>

                  <button type="submit" className="btn-primary w-full text-lg py-5 shadow-inner">
                    Wyślij zgłoszenie <Send size={20} />
                  </button>
                  
                  <p className="text-[10px] text-text-muted text-center italic">
                    Wysyłając formularz wyrażasz zgodę na kontakt w celu obsługi zapytania.
                  </p>
                </div>
             </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
