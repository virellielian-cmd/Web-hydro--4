import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import SchemaMarkup from './components/SchemaMarkup';
import Gallery from './components/Gallery';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'gallery'>('home');

  if (currentPage === 'gallery') {
    return <Gallery onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="min-h-screen">
      <SchemaMarkup />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio onOpenGallery={() => setCurrentPage('gallery')} />
        <Reviews />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}

