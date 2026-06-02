import React, { useState, useEffect, createContext } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Calculator from './components/Calculator';
import Dashboard from './components/Dashboard';
import CaseStudies from './components/CaseStudies';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Faq from './components/Faq';
import { translations } from './locales/translations';
import './App.css';

// Create Global App Context
export const AppContext = createContext();

export default function App() {
  // Initialize state from local storage or defaults
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('lang') || 'ar';
  });
  
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('currency') || 'EGP';
  });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showGlow, setShowGlow] = useState(false);

  // Translation helper function
  const t = (key) => {
    return translations[lang]?.[key] || key;
  };

  // Synchronize language and theme attributes with DOM and localStorage
  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('currency', currency);
  }, [currency]);

  // Track mouse coordinates for desktop custom cursor glow
  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    setShowGlow(true);

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <AppContext.Provider value={{ lang, setLang, theme, setTheme, t, currency, setCurrency }}>
      <div 
        className="portfolio-app" 
        style={{ 
          fontFamily: lang === 'ar' ? 'var(--font-ar)' : 'var(--font-en)' 
        }}
      >
        {/* Background spotlight follower */}
        {showGlow && (
          <div 
            className="cursor-glow" 
            style={{ 
              left: `${mousePos.x}px`, 
              top: `${mousePos.y}px` 
            }}
          />
        )}

        {/* Navbar */}
        <Navbar />

        <main>
          {/* Hero Section */}
          <Hero />

          {/* Strategic Services */}
          <Services />

          {/* Interactive ROAS Calculator */}
          <Calculator />

          {/* Campaign Simulator Dashboard */}
          <Dashboard />

          {/* Case Studies & Metrics proof */}
          <CaseStudies />

          {/* Career Bio & Contix Vision */}
          <About />

          {/* FAQ Accordion Section */}
          <Faq />

          {/* Call to Action intake form */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </AppContext.Provider>
  );
}
