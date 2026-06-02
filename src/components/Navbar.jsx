import React, { useState, useEffect, useContext } from 'react';
import { Menu, X, MessageCircle, Sun, Moon, Globe, Home, Sparkles, Calculator, LineChart, FileSpreadsheet, User, Send } from 'lucide-react';
import { AppContext } from '../App';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  
  // Consume global language/theme context
  const { lang, setLang, theme, setTheme, t } = useContext(AppContext);

  // Disable body scroll when mobile menu is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Detect active section on scroll
      const sections = ['home', 'services', 'calculator', 'dashboard', 'cases', 'about', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav_home'), id: 'home', icon: <Home size={16} /> },
    { name: t('nav_services'), id: 'services', icon: <Sparkles size={16} /> },
    { name: t('nav_calculator'), id: 'calculator', icon: <Calculator size={16} /> },
    { name: t('nav_dashboard'), id: 'dashboard', icon: <LineChart size={16} /> },
    { name: t('nav_cases'), id: 'cases', icon: <FileSpreadsheet size={16} /> },
    { name: t('nav_about'), id: 'about', icon: <User size={16} /> },
    { name: t('nav_contact'), id: 'contact', icon: <Send size={16} /> }
  ];

  const handleLinkClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 85;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const toggleLanguage = () => {
    setLang(prev => (prev === 'ar' ? 'en' : 'ar'));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const whatsappMsg = lang === 'ar'
    ? 'مرحباً أستاذ فارس، أود حجز جلسة استشارية مجانية لمراجعة حساباتي الإعلانية الحالية ومناقشة سبل التعاون مع Contix Agency لزيادة الأرباح.'
    : 'Hello Eng. Fares, I would like to book a free consultation session to review my current ad accounts and discuss potential collaboration with Contix Agency to scale sales.';
  const whatsappLink = `https://wa.me/201018431738?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <header className={isScrolled ? 'scrolled' : ''}>
      <div className="container nav-container">
        <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }}>
          <span className="text-gradient-cyan">{t('nav_logo_contix')}</span>
          <span style={{ color: 'var(--color-text)' }}>{t('nav_logo_agency')}</span>
          <span className="dot">.</span>
        </a>

        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
              >
                <span className="nav-link-icon">{link.icon}</span>
                <span className="nav-link-text">{link.name}</span>
              </a>
            </li>
          ))}
          {/* Mobile Theme and Language Toggles */}
          <li style={{ display: isOpen ? 'flex' : 'none', gap: '1rem', marginTop: '1.5rem', justifyContent: 'center' }}>
            <button className="nav-control-btn" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="nav-control-btn" onClick={toggleLanguage} aria-label="Toggle Language" style={{ fontFamily: 'var(--font-ar)', fontSize: '0.85rem', fontWeight: 'bold' }}>
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>
          </li>
          {/* Mobile CTA */}
          <li style={{ marginTop: '1rem', display: isOpen ? 'block' : 'none' }}>
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-secondary nav-cta-btn"
              style={{ width: '100%' }}
            >
              <MessageCircle size={18} style={{ color: 'var(--color-accent)' }} /> {t('nav_cta')}
            </a>
          </li>
        </ul>

        {/* Right Nav Options (Consultation + Switches) */}
        <div className="nav-cta">
          {/* Theme Toggle Button */}
          <button 
            className="nav-control-btn" 
            onClick={toggleTheme} 
            title={theme === 'dark' ? 'الوضع المضيء' : 'الوضع المظلم'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          {/* Language Toggle Button */}
          <button 
            className="nav-control-btn" 
            onClick={toggleLanguage}
            title={lang === 'ar' ? 'English' : 'العربية'}
            style={{ 
              fontFamily: lang === 'ar' ? 'var(--font-en)' : 'var(--font-ar)',
              fontSize: '0.85rem',
              fontWeight: 700
            }}
          >
            <Globe size={14} style={{ marginLeft: '4px' }} />
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary nav-cta-btn"
          >
            <MessageCircle size={16} style={{ color: 'var(--color-accent)' }} /> {t('nav_cta')}
          </a>
        </div>

        <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Backdrop */}
      {isOpen && (
        <div className="nav-backdrop" onClick={() => setIsOpen(false)}></div>
      )}

      {/* Styled toggle buttons */}
      <style>{`
        .nav-control-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          border: 1px solid var(--color-border);
          background: rgba(255, 255, 255, 0.03);
          color: var(--color-text-muted);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-smooth);
          outline: none;
        }
        
        .nav-control-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: var(--color-accent);
          color: var(--color-accent);
          box-shadow: 0 0 15px rgba(0, 242, 254, 0.15);
          transform: translateY(-1px);
        }
      `}</style>
    </header>
  );
}
