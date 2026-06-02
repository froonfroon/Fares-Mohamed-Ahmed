import React, { useState, useEffect, useContext } from 'react';
import { Server, ArrowUpRight, Shield, BarChart, Info } from 'lucide-react';
import { AppContext } from '../App';

export default function Dashboard() {
  const { lang, t } = useContext(AppContext);

  const [platform, setPlatform] = useState('meta');
  const [budget, setBudget] = useState(1000); // Daily budget
  const [ctr, setCtr] = useState(1.8);        // CTR %
  const [convRate, setConvRate] = useState(2.2); // Conversion Rate %

  // Platform defaults (AOV: Average Order Value, CPC_Base: cost per click)
  const platformSpecs = {
    meta: { name: 'Meta Ads', aov: 750, cpcBase: 5.5, label: 'Meta Campaign' },
    google: { name: 'Google Ads', aov: 1100, cpcBase: 9.0, label: 'Google Search' },
    tiktok: { name: 'TikTok Ads', aov: 620, cpcBase: 4.2, label: 'TikTok UGC' }
  };

  const spec = platformSpecs[platform];

  // Dynamic CPC calculation based on CTR (higher CTR -> lower CPC due to Quality Score / Relevance)
  const ctrRatio = 1.8 / ctr; // base CTR is 1.8%
  const simulatedCpc = Math.max(0.2, spec.cpcBase * ctrRatio);
  
  // Daily Calculations
  const clicks = Math.round(budget / simulatedCpc);
  const conversions = Math.round(clicks * (convRate / 100));
  const revenue = conversions * spec.aov;
  const roas = budget > 0 ? (revenue / budget) : 0;

  // Monthly Projections for display
  const monthlySpend = budget * 30;
  const monthlyRevenue = revenue * 30;

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Generate SVG chart points (representing 6 weeks of revenue growth)
  const chartWeeks = lang === 'ar' 
    ? ['أسبوع 1', 'أسبوع 2', 'أسبوع 3', 'أسبوع 4', 'أسبوع 5', 'أسبوع 6'] 
    : ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6'];

  const waveFactors = [0.45, 0.65, 0.8, 0.72, 0.95, 1.0]; // simulated growth curve
  const points = waveFactors.map(factor => monthlyRevenue * factor);
  
  // Map points to SVG coordinates (width 480, height 130, margin top/bottom 15)
  const svgWidth = 480;
  const svgHeight = 130;
  const paddingX = 40;
  const paddingY = 15;
  const chartMax = Math.max(...points, 1000);
  
  const coords = points.map((val, idx) => {
    const x = paddingX + (idx * (svgWidth - paddingX * 2) / (points.length - 1));
    const y = svgHeight - paddingY - (val / chartMax * (svgHeight - paddingY * 2));
    return { x, y };
  });

  // Create path string for the line
  const pathData = coords.reduce((acc, c, idx) => {
    return acc + `${idx === 0 ? 'M' : 'L'} ${c.x} ${c.y} `;
  }, '');

  // Create filled path string (closed loop to bottom)
  const filledPathData = pathData + 
    `L ${coords[coords.length - 1].x} ${svgHeight - paddingY} ` + 
    `L ${coords[0].x} ${svgHeight - paddingY} Z`;

  const currencyText = lang === 'ar' ? ' ج.م' : ' EGP';

  return (
    <section className="dashboard-hub-section section-padding" id="dashboard">
      <div className="container dashboard-hub-grid">
        {/* Info Column */}
        <div className="dh-info-column">
          <div className="badge" style={{ background: 'rgba(0, 255, 135, 0.08)', color: 'var(--color-success)', borderColor: 'rgba(0, 255, 135, 0.15)' }}>
            <Server size={14} /> {t('dash_badge')}
          </div>
          <h2>{t('dash_title')}</h2>
          <p>{t('dash_subtitle')}</p>

          <ul className="dh-info-list">
            <li className="dh-info-item">
              <div className="dh-info-icon"><Server size={18} /></div>
              <div className="dh-info-text">
                <h4>{t('dash_p1_title')}</h4>
                <p>{t('dash_p1_text')}</p>
              </div>
            </li>
            <li className="dh-info-item">
              <div className="dh-info-icon"><ArrowUpRight size={18} /></div>
              <div className="dh-info-text">
                <h4>{t('dash_p2_title')}</h4>
                <p>{t('dash_p2_text')}</p>
              </div>
            </li>
            <li className="dh-info-item">
              <div className="dh-info-icon"><Shield size={18} /></div>
              <div className="dh-info-text">
                <h4>{t('dash_p3_title')}</h4>
                <p>{t('dash_p3_text')}</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Dashboard Live Mockup */}
        <div className="dh-dashboard-mockup">
          <div className="agency-panel">
            <div className="panel-header">
              <div className="db-title">
                <span className="db-status"></span>
                <span>{t('dash_live_sim')}</span>
              </div>
              <div className="panel-meta">
                <select 
                  className="panel-filter" 
                  value={platform} 
                  onChange={(e) => setPlatform(e.target.value)}
                  style={{ direction: 'ltr' }}
                >
                  <option value="meta">Meta Ads Campaign</option>
                  <option value="google">Google Ads Campaign</option>
                  <option value="tiktok">TikTok Ads Campaign</option>
                </select>
              </div>
            </div>

            <div className="panel-body">
              {/* Display boxes */}
              <div className="panel-stats-grid">
                <div className="panel-stat-box">
                  <span className="panel-stat-label">{t('dash_stat_spend')}</span>
                  <div className="panel-stat-val">
                    {formatNumber(monthlySpend)}{currencyText}
                  </div>
                </div>
                <div className="panel-stat-box">
                  <span className="panel-stat-label">{t('dash_stat_rev')}</span>
                  <div className="panel-stat-val text-gradient-green">
                    {formatNumber(monthlyRevenue)}{currencyText}
                  </div>
                </div>
                <div className="panel-stat-box">
                  <span className="panel-stat-label">{t('dash_stat_roas')}</span>
                  <div className="panel-stat-val text-gradient-cyan">
                    X{roas.toFixed(1)}
                  </div>
                </div>
              </div>

              {/* Glowing SVG Chart */}
              <div className="chart-wrapper">
                <div style={{ position: 'absolute', top: '10px', [lang === 'ar' ? 'right' : 'left']: '15px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <BarChart size={12} />
                  <span>{t('dash_chart_title')}</span>
                </div>
                
                <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} width="100%" height="100%" style={{ overflow: 'visible' }}>
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.00" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Gridlines */}
                  {[0, 0.25, 0.5, 0.75, 1.0].map((ratio, idx) => {
                    const y = paddingY + (ratio * (svgHeight - paddingY * 2));
                    return (
                      <line 
                        key={idx} 
                        x1={paddingX} 
                        y1={y} 
                        x2={svgWidth - paddingX} 
                        y2={y} 
                        stroke="rgba(255, 255, 255, 0.04)" 
                        strokeDasharray="3 3"
                      />
                    );
                  })}

                  {/* Filled Area */}
                  <path d={filledPathData} fill="url(#chartGradient)" />

                  {/* Main Line */}
                  <path 
                    d={pathData} 
                    fill="none" 
                    stroke="var(--color-accent)" 
                    strokeWidth="3.5" 
                    filter="drop-shadow(0px 0px 8px rgba(0, 242, 254, 0.5))"
                  />

                  {/* Verticals and Dots */}
                  {coords.map((c, idx) => (
                    <g key={idx}>
                      <circle 
                        cx={c.x} 
                        cy={c.y} 
                        r="4" 
                        fill="#fff" 
                        stroke="var(--color-primary)" 
                        strokeWidth="2.5" 
                      />
                      {/* Tooltip revenue figures */}
                      <text 
                        x={c.x} 
                        y={c.y - 10} 
                        fill="var(--color-text)" 
                        fontSize="8.5" 
                        fontFamily="var(--font-en)"
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        {formatNumber(Math.round(points[idx] / 1000))}K
                      </text>
                      {/* Week Labels */}
                      <text 
                        x={c.x} 
                        y={svgHeight - 2} 
                        fill="var(--color-text-muted)" 
                        fontSize="9.5" 
                        fontFamily={lang === 'ar' ? 'var(--font-ar)' : 'var(--font-en)'}
                        textAnchor="middle"
                      >
                        {chartWeeks[idx]}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Dynamic Sliders inside Panel */}
              <div className="sim-controls">
                <div className="sim-control-group">
                  <div className="sim-control-label-row">
                    <span>{t('dash_slider_spend')}</span>
                    <span>{formatNumber(budget)}{currencyText}</span>
                  </div>
                  <input 
                    type="range" 
                    min="100" 
                    max="5000" 
                    step="100" 
                    value={budget} 
                    onChange={(e) => setBudget(parseInt(e.target.value))}
                  />
                </div>

                <div className="sim-control-group">
                  <div className="sim-control-label-row">
                    <span>{t('dash_slider_ctr')}</span>
                    <span>{ctr.toFixed(1)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.5" 
                    max="5.0" 
                    step="0.1" 
                    value={ctr} 
                    onChange={(e) => setCtr(parseFloat(e.target.value))}
                  />
                </div>

                <div className="sim-control-group" style={{ gridColumn: 'span 2' }}>
                  <div className="sim-control-label-row">
                    <span>{t('dash_slider_conv')}</span>
                    <span>{convRate.toFixed(1)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.5" 
                    max="8.0" 
                    step="0.1" 
                    value={convRate} 
                    onChange={(e) => setConvRate(parseFloat(e.target.value))}
                  />
                </div>
              </div>

              <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.5rem', alignItems: 'center', background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.04)', borderRadius: '8px', padding: '0.75rem' }}>
                <Info size={14} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                <p style={{ fontSize: '0.75rem', margin: 0, color: 'var(--color-text-muted)' }}>
                  {t('dash_info_tip')} ({simulatedCpc.toFixed(2)}{currencyText}).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
