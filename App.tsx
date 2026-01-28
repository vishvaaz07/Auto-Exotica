import React from 'react';
import { Hero } from './components/Hero';
import { CarGrid } from './components/CarGrid';
import { ContactSection } from './components/ContactSection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950">
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter text-white">
            AUTO<span className="text-indigo-500">EXOTICA</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#explore" className="hover:text-white transition-colors">Showroom</a>
            <a href="#" className="hover:text-white transition-colors">Services</a>
          </nav>
          <a
            href="#contact"
            className="px-5 py-2 text-sm font-semibold text-white bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </header>
      
      <main>
        <Hero />
        <CarGrid />
        <div id="contact">
          <ContactSection />
        </div>
      </main>
      
      <footer className="py-8 text-center text-slate-600 text-sm bg-slate-950 border-t border-slate-900">
        <p>© {new Date().getFullYear()} AutoExotica. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;