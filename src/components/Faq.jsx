import React, { useState, useContext } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { AppContext } from '../App';

export default function Faq() {
  const { t, lang } = useContext(AppContext);
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    { q: t('faq_q1'), a: t('faq_a1') },
    { q: t('faq_q2'), a: t('faq_a2') },
    { q: t('faq_q3'), a: t('faq_a3') },
    { q: t('faq_q4'), a: t('faq_a4') },
    { q: t('faq_q5'), a: t('faq_a5') },
  ];

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // Generate dynamic JSON-LD structured data for Google FAQ Rich Snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <section className="faq-section section-padding" id="faq">
      {/* Inject Schema.org markup for Google Crawlers */}
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>

      <div className="container">
        <div className="section-header text-center">
          <div className="badge">
            <HelpCircle size={14} /> {lang === 'ar' ? 'الأسئلة الشائعة' : 'FAQs'}
          </div>
          <h2 className="text-gradient-cyan">{t('faq_title')}</h2>
          <p>{t('faq_subtitle')}</p>
        </div>

        <div className="faq-grid">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                key={index} 
                className={`faq-item glass-panel ${isOpen ? 'active' : ''}`}
                onClick={() => handleToggle(index)}
              >
                <div className="faq-question">
                  <h3>{faq.q}</h3>
                  <span className={`faq-icon ${isOpen ? 'open' : ''}`}>
                    <ChevronDown size={20} />
                  </span>
                </div>
                <div className="faq-answer-wrapper" style={{ maxHeight: isOpen ? '300px' : '0' }}>
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
