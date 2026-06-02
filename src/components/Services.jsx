import React, { useState, useContext } from 'react';
import { Globe as LucideGlobe, Smartphone, CheckCircle, Cpu, BarChart2, Server, HelpCircle, X } from 'lucide-react';
import { AppContext } from '../App';

const FacebookIcon = ({ size = 24, ...props }) => (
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

export default function Services() {
  const { t } = useContext(AppContext);
  const [activeModal, setActiveModal] = useState(null);

  const servicesData = [
    {
      id: 'meta',
      icon: <FacebookIcon size={26} />,
      title: t('service_meta_title'),
      description: t('service_meta_desc'),
      points: [
        t('service_meta_p1'),
        t('service_meta_p2'),
        t('service_meta_p3')
      ],
      strategy: {
        title: t('meta_strategy_title'),
        overview: t('meta_strategy_overview'),
        steps: [
          { name: t('meta_step1_name'), text: t('meta_step1_text') },
          { name: t('meta_step2_name'), text: t('meta_step2_text') },
          { name: t('meta_step3_name'), text: t('meta_step3_text') }
        ]
      }
    },
    {
      id: 'google',
      icon: <LucideGlobe size={26} />,
      title: t('service_google_title'),
      description: t('service_google_desc'),
      points: [
        t('service_google_p1'),
        t('service_google_p2'),
        t('service_google_p3')
      ],
      strategy: {
        title: t('google_strategy_title'),
        overview: t('google_strategy_overview'),
        steps: [
          { name: t('google_step1_name'), text: t('google_step1_text') },
          { name: t('google_step2_name'), text: t('google_step2_text') },
          { name: t('google_step3_name'), text: t('google_step3_text') }
        ]
      }
    },
    {
      id: 'tiktok',
      icon: <Smartphone size={26} />,
      title: t('service_tiktok_title'),
      description: t('service_tiktok_desc'),
      points: [
        t('service_tiktok_p1'),
        t('service_tiktok_p2'),
        t('service_tiktok_p3')
      ],
      strategy: {
        title: t('tiktok_strategy_title'),
        overview: t('tiktok_strategy_overview'),
        steps: [
          { name: t('tiktok_step1_name'), text: t('tiktok_step1_text') },
          { name: t('tiktok_step2_name'), text: t('tiktok_step2_text') },
          { name: t('tiktok_step3_name'), text: t('tiktok_step3_text') }
        ]
      }
    }
  ];

  const marqueeItems = [
    { text: 'Google Analytics 4', icon: <BarChart2 size={16} /> },
    { text: 'Google Tag Manager', icon: <Cpu size={16} /> },
    { text: 'Conversion API (CAPI)', icon: <Server size={16} /> },
    { text: 'Server-Side Tracking', icon: <Server size={16} /> },
    { text: 'Looker Studio Reports', icon: <BarChart2 size={16} /> },
    { text: 'Funnel Optimization', icon: <CheckCircle size={16} /> },
    { text: 'Retargeting Funnels', icon: <CheckCircle size={16} /> }
  ];

  return (
    <section className="services-section section-padding" id="services">
      <div className="container">
        <div className="section-header">
          <h2 className="text-gradient-cyan">{t('services_title')}</h2>
          <p>{t('services_subtitle')}</p>
        </div>

        <div className="services-grid">
          {servicesData.map((service) => (
            <div className="service-card glass-panel" key={service.id}>
              <div className="service-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              
              <ul className="service-list" style={{ marginBottom: '1.5rem' }}>
                {service.points.map((point, index) => (
                  <li className="service-list-item" key={index}>
                    <CheckCircle />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <button 
                className="btn btn-secondary" 
                onClick={() => setActiveModal(service)}
                style={{ width: '100%', padding: '0.65rem 1rem', fontSize: '0.9rem', marginTop: 'auto' }}
              >
                {t('services_strategy_btn')} <HelpCircle size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Technical Ecosystem Marquee */}
        <div className="ecosystem-marquee">
          <div className="marquee-content">
            {/* Display list twice for infinite loop styling */}
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <div className="marquee-item" key={index}>
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Strategy Detail Modal Overlay */}
      {activeModal && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-content" style={{ background: 'var(--color-modal-bg)' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModal(null)}>
              <X size={18} />
            </button>
            
            <div style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'rgba(0, 242, 254, 0.08)',
                  color: 'var(--color-accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {activeModal.icon}
                </div>
                <h3 className="text-gradient-cyan" style={{ fontSize: '1.5rem' }}>{activeModal.strategy.title}</h3>
              </div>

              <p style={{ color: 'var(--color-text)', fontSize: '1rem', fontWeight: '600', marginBottom: '1.5rem' }}>
                {activeModal.strategy.overview}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {activeModal.strategy.steps.map((step, idx) => (
                  <div key={idx} style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '12px',
                    padding: '1.1rem'
                  }}>
                    <h4 style={{ color: 'var(--color-accent)', fontSize: '0.95rem', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{
                        background: 'rgba(0, 242, 254, 0.1)',
                        color: 'var(--color-accent)',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-en)'
                      }}>{idx + 1}</span>
                      {step.name}
                    </h4>
                    <p style={{ fontSize: '0.85rem', lineHeight: '1.5', color: 'var(--color-text-muted)' }}>{step.text}</p>
                  </div>
                ))}
              </div>

              <button 
                className="btn btn-primary" 
                onClick={() => setActiveModal(null)}
                style={{ width: '100%', marginTop: '2rem', padding: '0.75rem' }}
              >
                {t('services_modal_close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
