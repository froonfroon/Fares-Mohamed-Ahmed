import React, { useState, useEffect, useRef, useContext } from 'react';
import { TrendingUp, Award, Wallet, Activity, Calculator, MessageCircle } from 'lucide-react';
import { AppContext } from '../App';

export default function Hero() {
  const { lang, t } = useContext(AppContext);

  const [stats, setStats] = useState({
    exp: 0,
    clients: 0,
    budget: 0,
    roas: 0
  });

  const [liveRevenue, setLiveRevenue] = useState(328000);
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({ transform: 'rotateX(0deg) rotateY(0deg) scale(1)', transition: 'transform 0.5s ease' });
  const [badgeStyles, setBadgeStyles] = useState({
    roas: { transform: 'translateZ(60px) translateX(0px) translateY(0px)', transition: 'transform 0.5s ease' },
    budget: { transform: 'translateZ(50px) translateX(0px) translateY(0px)', transition: 'transform 0.5s ease' },
    live: { transform: 'translateZ(70px) translateX(0px) translateY(0px)', transition: 'transform 0.5s ease' }
  });

  // Roll up stats counter on load
  useEffect(() => {
    const duration = 1800; // 1.8s animation
    const steps = 60;
    const stepTime = duration / steps;
    let step = 0;

    const targets = { exp: 5, clients: 250, budget: 505000, roas: 8 };

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setStats({
        exp: Math.min(Math.round(targets.exp * progress), targets.exp),
        clients: Math.min(Math.round(targets.clients * progress), targets.clients),
        budget: Math.min(Math.round(targets.budget * progress), targets.budget),
        roas: Math.min(Math.round(targets.roas * progress), targets.roas)
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  // Live client revenue simulation ticker
  useEffect(() => {
    const timer = setInterval(() => {
      const randomAdd = Math.floor(Math.random() * 700) + 100;
      setLiveRevenue(prev => prev + randomAdd);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // 3D Tilt Handlers
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse x within card
    const y = e.clientY - rect.top;  // mouse y within card

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (max 12 deg)
    const rotateY = ((x - centerX) / centerX) * 12;
    const rotateX = -((y - centerY) / centerY) * 12;

    setTiltStyle({
      transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.025)`,
      transition: 'transform 0.1s ease-out'
    });

    // Shift floating child badges relative to rotation to give 3D depth
    const shiftX = ((x - centerX) / centerX) * 15;
    const shiftY = ((y - centerY) / centerY) * 15;

    setBadgeStyles({
      roas: {
        transform: `translateZ(75px) translateX(${shiftX * 1.2}px) translateY(${shiftY * 1.2}px)`,
        transition: 'transform 0.1s ease-out'
      },
      budget: {
        transform: `translateZ(60px) translateX(${shiftX * 0.9}px) translateY(${shiftY * 0.9}px)`,
        transition: 'transform 0.1s ease-out'
      },
      live: {
        transform: `translateZ(85px) translateX(${shiftX * 1.4}px) translateY(${shiftY * 1.4}px)`,
        transition: 'transform 0.1s ease-out'
      }
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'rotateX(0deg) rotateY(0deg) scale(1)',
      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
    });
    setBadgeStyles({
      roas: { transform: 'translateZ(60px) translateX(0px) translateY(0px)', transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' },
      budget: { transform: 'translateZ(50px) translateX(0px) translateY(0px)', transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' },
      live: { transform: 'translateZ(70px) translateX(0px) translateY(0px)', transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }
    });
  };

  const scrollSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 85;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const currencyText = lang === 'ar' ? ' ج.م' : ' EGP';

  const whatsappMsg = lang === 'ar'
    ? 'مرحباً أستاذ فارس، أود حجز جلسة استشارية مجانية لمراجعة حساباتي الإعلانية الحالية ومناقشة سبل التعاون مع Contix Agency لزيادة الأرباح.'
    : 'Hello Eng. Fares, I would like to book a free consultation session to review my current ad accounts and discuss potential collaboration with Contix Agency to scale sales.';
  const whatsappLink = `https://wa.me/201018431738?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <section className="hero-section section-padding" id="home">
      <div className="container grid-2">
        <div className="hero-content">
          <div className="badge">
            <TrendingUp size={14} /> {t('hero_badge')}
          </div>
          <h1 className="hero-title">{t('hero_title')}</h1>
          <h2 className="hero-subtitle text-gradient-cyan">
            {t('hero_subtitle')}
          </h2>
          <p className="hero-bio">
            {t('hero_bio')}
          </p>

          <div className="hero-cta">
            <button onClick={() => scrollSection('calculator')} className="btn btn-primary">
              {t('hero_cta_calc')} <Calculator size={18} />
            </button>
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-secondary"
            >
              {t('hero_cta_consult')} <MessageCircle size={18} />
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">{stats.exp}+</span>
              <span className="stat-label">{t('hero_stat_exp')}</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">{stats.clients}+</span>
              <span className="stat-label">{t('hero_stat_clients')}</span>
            </div>
            <div className="stat-item" style={{ minWidth: '140px' }}>
              <span className="stat-num">+{formatNumber(stats.budget)}</span>
              <span className="stat-label">{t('hero_stat_budget')}</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">X{stats.roas}</span>
              <span className="stat-label">{t('hero_stat_roas')}</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div 
            className="profile-card-3d" 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={tiltStyle}
          >
            <div className="profile-card-glow"></div>
            <div className="profile-image-container">
              <img 
                src="/profile-fares.jpeg" 
                alt={t('hero_title')} 
                className="hero-profile-img"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
                }}
              />
            </div>

            {/* Stats List below the image */}
            <div className="profile-card-stats">
              <div className="card-stat-item">
                <div className="fb-icon green">
                  <Award size={16} />
                </div>
                <div className="fb-text">
                  <span>{t('hero_badge_roas_label')}</span>
                  <strong>{t('hero_badge_roas_val')}</strong>
                </div>
              </div>

              <div className="card-stat-item">
                <div className="fb-icon blue">
                  <Wallet size={16} />
                </div>
                <div className="fb-text">
                  <span>{t('hero_badge_cpl_label')}</span>
                  <strong>{t('hero_badge_cpl_val')}</strong>
                </div>
              </div>

              <div className="card-stat-item">
                <div className="fb-icon cyan">
                  <Activity size={16} className="hero-live-counter" />
                </div>
                <div className="fb-text">
                  <span>{t('hero_badge_live_label')}</span>
                  <strong style={{ color: 'var(--color-success)' }}>
                    +{formatNumber(liveRevenue)}{currencyText}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
