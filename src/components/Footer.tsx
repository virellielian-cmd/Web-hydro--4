import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-20 pb-24 lg:pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="flex items-center gap-3 mb-6 group">
              <img 
                src="/images/hydrogaz24-logo2.png" 
                alt="HydroGaz24 Icon" 
                className="w-12 h-12 object-contain bg-white rounded-lg p-1"
              />
              <div className="flex flex-col">
                <span className="font-extrabold text-2xl leading-none">HydroGaz24</span>
                <span className="text-[10px] uppercase tracking-widest text-white/60 font-bold">Robert Kozka</span>
              </div>
            </a>
            <p className="text-white/70 leading-relaxed mb-6">
              Profesjonalne usługi hydrauliczne, gazowe i grzewcze na terenie Poznania i okolic. Doświadczenie budowane od 1989 roku.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-6">Główne Usługi</h4>
            <ul className="space-y-4 text-white/70">
              <li><a href="#uslugi" className="hover:text-white transition-colors">Instalacje Wod-Kan</a></li>
              <li><a href="#uslugi" className="hover:text-white transition-colors">Pogotowie Hydrauliczne</a></li>
              <li><a href="#uslugi" className="hover:text-white transition-colors">Instalacje Gazowe</a></li>
              <li><a href="#uslugi" className="hover:text-white transition-colors">Instalacje Grzewcze</a></li>
              <li><a href="#uslugi" className="hover:text-white transition-colors">Biały Montaż</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-6">Szybkie Linki</h4>
            <ul className="space-y-4 text-white/70">
              <li><a href="#o-firmie" className="hover:text-white transition-colors">O firmie</a></li>
              <li><a href="#realizacje" className="hover:text-white transition-colors">Realizacje</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Pytania i odpowiedzi</a></li>
              <li><a href="#kontakt" className="hover:text-white transition-colors">Kontakt</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-6">Kontakt</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={20} className="text-secondary shrink-0" />
                <div>
                  <a href="tel:+48508261086" className="block hover:text-secondary transition-colors">+48 508 261 086</a>
                  <a href="tel:+48618300331" className="block text-white/60 text-sm">61 830 03 31</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={20} className="text-secondary shrink-0" />
                <a href="mailto:kozka63@onet.pl" className="hover:text-secondary transition-colors">kozka63@onet.pl</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-secondary shrink-0" />
                <span className="text-white/60 leading-tight">ul. Świętej Trójcy 11,<br />61-482 Poznań (Wilda)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
          <p>© {currentYear} HydroGaz24 Robert Kozka. Wszelkie prawa zastrzeżone.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Polityka prywatności</a>
            <a href="#" className="hover:text-white transition-colors">Projekt i realizacja</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
