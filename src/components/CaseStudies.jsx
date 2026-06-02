import React, { useState, useContext } from 'react';
import { Search, Globe, Smartphone, X, ZoomIn } from 'lucide-react';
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

export default function CaseStudies() {
  const { lang, t } = useContext(AppContext);
  const [filter, setFilter] = useState('all');
  const [activeCase, setActiveCase] = useState(null);
  const [zoomImg, setZoomImg] = useState(null);

  const casesData = [
    {
      id: 1,
      category: 'tiktok',
      platformIcon: <Smartphone size={14} />,
      platformLabel: 'TikTok & Snapchat Ads',
      title: t('case1_title'),
      image: '/case-tiktok-ecommerce.jpeg',
      caption: t('case1_caption'),
      challenge: t('case1_challenge'),
      solution: t('case1_solution'),
      budget: lang === 'ar' ? '50,000 ر.س' : '50,000 SAR',
      roas: lang === 'ar' ? 'X6.4' : '6.4x',
      metricLabel: t('case1_sales_label'),
      metricVal: lang === 'ar' ? '320,000 ر.س' : '320,000 SAR',
      tech: lang === 'ar' 
        ? ['سوق الخليج', 'CAPI Server-Side', 'TikTok Catalog', 'Snapchat Retargeting']
        : ['GCC Market', 'CAPI Server-Side', 'TikTok Catalog', 'Snapchat Retargeting']
    },
    {
      id: 2,
      category: 'meta',
      platformIcon: <FacebookIcon size={14} />,
      platformLabel: 'Meta Ads',
      title: t('case2_title'),
      image: '/case-meta-realestate.jpeg',
      caption: t('case2_caption'),
      challenge: t('case2_challenge'),
      solution: t('case2_solution'),
      budget: lang === 'ar' ? '120,000 ج.م' : '120,000 EGP',
      roas: lang === 'ar' ? 'X8.2' : '8.2x',
      metricLabel: t('case2_sales_label'),
      metricVal: t('case2_sales_val'),
      tech: lang === 'ar'
        ? ['السوق المصري', 'Meta Lead Forms', 'Audience Filtering', 'CRM Integration']
        : ['EG Market', 'Meta Lead Forms', 'Audience Filtering', 'CRM Integration']
    },
    {
      id: 3,
      category: 'meta',
      platformIcon: <FacebookIcon size={14} />,
      platformLabel: 'Meta Ads',
      title: t('case3_title'),
      image: '/case-meta-cosmetics.jpeg',
      caption: t('case3_caption'),
      challenge: t('case3_challenge'),
      solution: t('case3_solution'),
      budget: lang === 'ar' ? '35,000 ر.س' : '35,000 SAR',
      roas: lang === 'ar' ? 'X7.5' : '7.5x',
      metricLabel: t('case3_sales_label'),
      metricVal: lang === 'ar' ? '262,500 ر.س' : '262,500 SAR',
      tech: lang === 'ar'
        ? ['الرياض وجدة', 'Advantage+ Shopping', 'Dynamic Remarketing', 'Analytics Setup']
        : ['Riyadh & Jeddah', 'Advantage+ Shopping', 'Dynamic Remarketing', 'Analytics Setup']
    },
    {
      id: 4,
      category: 'google',
      platformIcon: <Globe size={14} />,
      platformLabel: 'Google Ads',
      title: t('case4_title'),
      image: '/case-google-app.jpeg',
      caption: t('case4_caption'),
      challenge: t('case4_challenge'),
      solution: t('case4_solution'),
      budget: lang === 'ar' ? '18,000 ج.م' : '18,000 EGP',
      roas: lang === 'ar' ? '0.18$ للتحميل' : '$0.18 CPI',
      metricLabel: t('case4_sales_label'),
      metricVal: lang === 'ar' ? '+12,000 تثبيت' : '+12,000 Installs',
      tech: lang === 'ar'
        ? ['مصر والخليج', 'Firebase Tracking', 'App Actions Campaign', 'GTM Mobile SDK']
        : ['EG & Gulf', 'Firebase Tracking', 'App Actions Campaign', 'GTM Mobile SDK']
    }
  ];

  const filteredCases = filter === 'all' 
    ? casesData 
    : casesData.filter(c => c.category === filter);

  return (
    <section className="cases-section section-padding" id="cases">
      <div className="container">
        <div className="section-header">
          <h2 className="text-gradient-cyan">{t('cases_title')}</h2>
          <p>{t('cases_subtitle')}</p>
        </div>

        {/* Filter Tabs */}
        <div className="cases-filter-bar">
          <button 
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            {t('cases_filter_all')}
          </button>
          <button 
            className={`filter-tab ${filter === 'meta' ? 'active' : ''}`}
            onClick={() => setFilter('meta')}
          >
            <FacebookIcon size={16} /> Meta Ads
          </button>
          <button 
            className={`filter-tab ${filter === 'google' ? 'active' : ''}`}
            onClick={() => setFilter('google')}
          >
            <Globe size={16} /> Google Ads
          </button>
          <button 
            className={`filter-tab ${filter === 'tiktok' ? 'active' : ''}`}
            onClick={() => setFilter('tiktok')}
          >
            <Smartphone size={16} /> TikTok & Snapchat
          </button>
        </div>

        {/* Grid */}
        <div className="cases-grid">
          {filteredCases.map((c) => (
            <div className="case-card glass-panel" key={c.id}>
              <div className="case-image-wrapper">
                <img src={c.image} alt={c.title} className="case-img" />
                <div className="case-image-overlay" onClick={() => setZoomImg(c)}>
                  <ZoomIn size={24} />
                  <span>{t('cases_zoom_label')}</span>
                </div>
                <span className="case-platform-badge">
                  {c.platformIcon} {c.platformLabel}
                </span>
              </div>

              <div className="case-body">
                <h3 className="case-title">{c.title}</h3>
                <p className="case-description">
                  <strong>{t('cases_lbl_challenge').split(' ')[1] || 'Challenge'}:</strong> {c.challenge.substring(0, 100)}...
                </p>

                <div className="case-results-bar">
                  <div className="case-result-item">
                    <span className="case-result-label">{t('cases_lbl_spend')}</span>
                    <span className="case-result-val">{c.budget}</span>
                  </div>
                  <div className="case-result-item">
                    <span className="case-result-label">{c.metricLabel}</span>
                    <span className="case-result-val">{c.metricVal}</span>
                  </div>
                  <div className="case-result-item">
                    <span className="case-result-label">{t('cases_lbl_roas')}</span>
                    <span className="case-result-val text-gradient-green">{c.roas}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                  <button 
                    className="btn btn-secondary"
                    onClick={() => setActiveCase(c)}
                    style={{ flex: 1, padding: '0.65rem', fontSize: '0.85rem' }}
                  >
                    {t('cases_btn_details')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Details Modal */}
      {activeCase && (
        <div className="modal-overlay" onClick={() => setActiveCase(null)}>
          <div className="modal-content" style={{ maxWidth: '700px', background: 'var(--color-modal-bg)' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveCase(null)}>
              <X size={18} />
            </button>

            <div style={{ padding: '2.5rem' }}>
              <span className="badge">{t('cases_badge')}</span>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--color-text)', marginBottom: '1.5rem', lineHeight: '1.4' }}>{activeCase.title}</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.75rem' }}>
                <div style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '1.25rem' }}>
                  <h4 style={{ color: 'var(--color-warning)', fontSize: '0.95rem', marginBottom: '0.4rem' }}>{t('cases_lbl_challenge')}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>{activeCase.challenge}</p>
                </div>

                <div style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '1.25rem' }}>
                  <h4 style={{ color: 'var(--color-accent)', fontSize: '0.95rem', marginBottom: '0.4rem' }}>{t('cases_lbl_solution')}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>{activeCase.solution}</p>
                </div>
              </div>

              {/* Metrics Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', background: 'rgba(0, 242, 254, 0.03)', border: '1px solid rgba(0, 242, 254, 0.12)', borderRadius: '12px', padding: '1rem 0', textAlign: 'center', marginBottom: '1.5rem' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{t('cases_lbl_spend')}</div>
                  <div style={{ fontFamily: 'var(--font-en)', fontSize: '1.15rem', fontWeight: '800', marginTop: '0.2rem', color: 'var(--color-text)' }}>{activeCase.budget}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{activeCase.metricLabel}</div>
                  <div style={{ fontFamily: 'var(--font-en)', fontSize: '1.15rem', fontWeight: '800', marginTop: '0.2rem', color: 'var(--color-text)' }}>{activeCase.metricVal}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{t('cases_lbl_roas')}</div>
                  <div style={{ fontFamily: 'var(--font-en)', fontSize: '1.15rem', fontWeight: '800', marginTop: '0.2rem', color: 'var(--color-success)' }}>{activeCase.roas}</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                {activeCase.tech.map((t, idx) => (
                  <span key={idx} className="case-tech-tag">{t}</span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    setZoomImg(activeCase);
                    setActiveCase(null);
                  }}
                  style={{ flex: 1, padding: '0.75rem' }}
                >
                  {t('cases_btn_zoom')}
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={() => setActiveCase(null)}
                  style={{ padding: '0.75rem 1.5rem' }}
                >
                  {t('cases_btn_close')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Screenshot Zoom Modal */}
      {zoomImg && (
        <div 
          className="modal-overlay" 
          onClick={() => setZoomImg(null)}
          style={{ background: 'rgba(3, 5, 10, 0.95)', zIndex: 1100 }}
        >
          <button className="modal-close-btn" onClick={() => setZoomImg(null)}>
            <X size={18} />
          </button>
          
          <div 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              maxWidth: '900px', 
              width: '100%',
              padding: '1rem'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={zoomImg.image} 
              alt={zoomImg.title} 
              style={{ 
                maxWidth: '100%', 
                maxHeight: '75vh', 
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.8)' 
              }}
            />
            <p style={{ color: '#fff', fontSize: '1rem', fontWeight: '700', marginTop: '1.5rem', textAlign: 'center' }}>
              {zoomImg.caption}
            </p>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginTop: '0.25rem', textAlign: 'center' }}>
              {t('cases_lightbox_proof')}
            </p>
            
            <button 
              className="btn btn-secondary" 
              onClick={() => setZoomImg(null)}
              style={{ marginTop: '1.5rem', padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}
            >
              {t('cases_lightbox_close')}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
