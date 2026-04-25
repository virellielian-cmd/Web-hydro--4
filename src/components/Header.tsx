import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Menu, X, ChevronRight } from 'lucide-react';

export default function Header({ onNavigateHome }: { onNavigateHome?: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O firmie', href: '#o-firmie' },
    { name: 'Usługi', href: '#uslugi' },
    { name: 'Realizacje', href: '#realizacje' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Kontakt', href: '#kontakt' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border-soft py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a 
          href="#" 
          onClick={onNavigateHome ? (e) => { e.preventDefault(); onNavigateHome(); } : undefined} 
          className="flex items-center gap-3 group"
        >
          <img 
            src="/images/hydrogaz24-logo1.png" 
            alt="HydroGaz24 Logo" 
            className="h-12 md:h-14 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={onNavigateHome ? (e) => { e.preventDefault(); onNavigateHome(); setTimeout(() => window.location.hash = link.href, 100); } : undefined}
              className="text-text-dark font-medium hover:text-secondary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a 
            href="tel:+48508261086" 
            className="flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors"
          >
            <Phone size={20} className="fill-primary/10" />
            <span>508 261 086</span>
          </a>
          <a 
            href="#kontakt" 
            onClick={onNavigateHome ? (e) => { e.preventDefault(); onNavigateHome(); setTimeout(() => window.location.hash = '#kontakt', 100); } : undefined}
            className="btn-primary py-3 px-6 text-sm"
          >
            Wycena <ChevronRight size={16} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-primary p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-border-soft lg:hidden"
          >
            <nav className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg font-semibold text-text-dark p-2 hover:bg-bg-light rounded-lg transition-colors"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (onNavigateHome) {
                      onNavigateHome();
                      setTimeout(() => window.location.hash = link.href, 100);
                    }
                  }}
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-border-soft" />
              <div className="flex flex-col gap-4 mt-2">
                <a 
                  href="tel:+48508261086" 
                  className="flex items-center justify-center gap-3 bg-bg-light p-4 rounded-xl text-primary font-extrabold text-xl"
                >
                  <Phone size={24} />
                  508 261 086
                </a>
                <a 
                  href="#kontakt" 
                  className="btn-primary w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (onNavigateHome) {
                      onNavigateHome();
                      setTimeout(() => window.location.hash = '#kontakt', 100);
                    }
                  }}
                >
                  Darmowa wycena
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
