import React, { useContext } from 'react';
import { Rocket, ShieldCheck, Coins, TrendingUp } from 'lucide-react';
import { AppContext } from '../App';

export default function About() {
  const { t } = useContext(AppContext);

  return (
    <section className="about-section section-padding" id="about">
      <div className="container about-grid">
        {/* Core Values / Agency Vision Card */}
        <div className="about-visual">
          <div className="agency-badge-card glass-panel">
            <h3 className="text-gradient-cyan">
              <Rocket size={20} /> {t('about_agency_vision')}
            </h3>
            <p>
              {t('about_agency_desc')}
            </p>
            
            <div className="agency-badge-list">
              <div className="agency-badge-item">
                <ShieldCheck size={18} className="accent-icon" />
                <span>{t('about_value1')}</span>
              </div>
              <div className="agency-badge-item">
                <Coins size={18} className="primary-icon" />
                <span>{t('about_value2')}</span>
              </div>
              <div className="agency-badge-item">
                <TrendingUp size={18} className="accent-icon" />
                <span>{t('about_value3')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Career Timeline */}
        <div className="about-info">
          <div className="badge">
            <TrendingUp size={14} /> {t('about_badge')}
          </div>
          <h2>{t('about_title')}</h2>
          <p className="about-bio">
            {t('about_desc')}
          </p>

          <div className="about-timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-duration">{t('about_t1_duration')}</span>
                <h4>{t('about_t1_title')}</h4>
                <p>{t('about_t1_desc')}</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-duration">{t('about_t2_duration')}</span>
                <h4>{t('about_t2_title')}</h4>
                <p>{t('about_t2_desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
