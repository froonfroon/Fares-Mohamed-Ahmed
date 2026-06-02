import React, { useContext } from 'react';
import { MessageCircle, Mail, Phone } from 'lucide-react';
import { AppContext } from '../App';

const FacebookIcon = ({ size = 20, ...props }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    fill="currentColor" 
    {...props}
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const LinkedinIcon = ({ size = 20, ...props }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    fill="currentColor" 
    {...props}
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export default function Footer() {
  const { lang, t } = useContext(AppContext);

  const whatsappMsg = lang === 'ar'
    ? 'مرحباً أستاذ فارس، أود حجز جلسة استشارية مجانية لمراجعة حساباتي الإعلانية الحالية ومناقشة سبل التعاون مع Contix Agency لزيادة الأرباح.'
    : 'Hello Eng. Fares, I would like to book a free consultation session to review my current ad accounts and discuss potential collaboration with Contix Agency to scale sales.';
  const whatsappLink = `https://wa.me/201018431738?text=${encodeURIComponent(whatsappMsg)}`;

  const handleLinkClick = (id) => {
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

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Col 1: Branding */}
        <div className="footer-col">
          <a href="#home" className="logo footer-logo" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }}>
            <span className="text-gradient-cyan">{t('nav_logo_contix')}</span>
            <span style={{ color: '#fff' }}>{t('nav_logo_agency')}</span>
            <span className="dot">.</span>
          </a>
          <p style={{ fontSize: '0.88rem', maxWidth: '300px' }}>
            {t('footer_desc')}
          </p>
        </div>

        {/* Col 2: Navigation */}
        <div className="footer-col">
          <h3>{t('footer_links_title')}</h3>
          <ul className="footer-links">
            <li><a href="#home" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }}>{t('nav_home')}</a></li>
            <li><a href="#services" onClick={(e) => { e.preventDefault(); handleLinkClick('services'); }}>{t('nav_services')}</a></li>
            <li><a href="#calculator" onClick={(e) => { e.preventDefault(); handleLinkClick('calculator'); }}>{t('nav_calculator')}</a></li>
            <li><a href="#dashboard" onClick={(e) => { e.preventDefault(); handleLinkClick('dashboard'); }}>{t('nav_dashboard')}</a></li>
            <li><a href="#cases" onClick={(e) => { e.preventDefault(); handleLinkClick('cases'); }}>{t('nav_cases')}</a></li>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}>{t('nav_about')}</a></li>
            <li><a href="#contact" onClick={(e) => { e.preventDefault(); handleLinkClick('contact'); }}>{t('nav_contact')}</a></li>
          </ul>
        </div>

        {/* Col 3: Direct Connect */}
        <div className="footer-col">
          <h3>{t('footer_cta_title')}</h3>
          <p style={{ fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            {t('contact_desc')}
          </p>
          <div className="footer-socials">
            <a 
              href={whatsappLink} 
              className="social-btn" 
              target="_blank" 
              rel="noreferrer"
              title="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
            <a 
              href="https://www.facebook.com/profile.php?id=61578523535615&locale=ar_AR" 
              className="social-btn" 
              target="_blank" 
              rel="noreferrer"
              title="Facebook"
            >
              <FacebookIcon size={18} />
            </a>
            <a 
              href="https://www.linkedin.com/in/fares-mohamed-0b12413b2?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
              className="social-btn" 
              target="_blank" 
              rel="noreferrer"
              title="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>
            <a 
              href="mailto:fm2022136@gmail.com" 
              className="social-btn" 
              title="Email"
            >
              <Mail size={18} />
            </a>
            <a 
              href="tel:201018431738" 
              className="social-btn" 
              title="Call"
            >
              <Phone size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {t('nav_logo_contix')} {t('nav_logo_agency')}. {t('footer_copyright')}</span>
        <div className="footer-bottom-links">
          <span>{t('footer_developed')}</span>
        </div>
      </div>
    </footer>
  );
}
