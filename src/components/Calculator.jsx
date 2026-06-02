import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../App';

export default function Calculator() {
  const { lang, t, currency, setCurrency } = useContext(AppContext);

  // Set initial values and steps based on currency selection
  const currencyConfigs = {
    EGP: { 
      symbol: lang === 'ar' ? ' ج.م' : ' EGP', 
      minSpend: 2000, 
      maxSpend: 150000, 
      step: 1000, 
      defaultSpend: 10000 
    },
    SAR: { 
      symbol: lang === 'ar' ? ' ر.س' : ' SAR', 
      minSpend: 500, 
      maxSpend: 35000, 
      step: 250, 
      defaultSpend: 2500 
    },
    USD: { 
      symbol: lang === 'ar' ? ' $' : ' USD', 
      minSpend: 200, 
      maxSpend: 15000, 
      step: 100, 
      defaultSpend: 1000 
    }
  };

  const [spend, setSpend] = useState(() => {
    const initialCurrency = localStorage.getItem('currency') || 'EGP';
    return currencyConfigs[initialCurrency]?.defaultSpend || 10000;
  });
  const [currentRoas, setCurrentRoas] = useState(2.0);
  const [targetRoas, setTargetRoas] = useState(5.0);

  // Sync spend when global currency changes
  useEffect(() => {
    if (currencyConfigs[currency]) {
      setSpend(currencyConfigs[currency].defaultSpend);
    }
  }, [currency]);

  const config = currencyConfigs[currency] || currencyConfigs.EGP;

  const handleCurrencyChange = (curr) => {
    setCurrency(curr);
  };

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Calculations
  const currentRev = spend * currentRoas;
  const targetRev = spend * targetRoas;
  const netProfitIncrease = targetRev - currentRev;

  // Scaling chart bars
  const maxChartVal = targetRev > 0 ? targetRev : 1;
  const currentWidthPercent = (currentRev / maxChartVal) * 100;
  const targetWidthPercent = 100;
  const netProfitPercent = (netProfitIncrease / maxChartVal) * 100;

  return (
    <section className="calculator-section section-padding" id="calculator">
      <div className="container">
        <div className="section-header">
          <h2 className="text-gradient-cyan">{t('calc_title')}</h2>
          <p>{t('calc_subtitle')}</p>
        </div>

        <div className="calc-grid">
          {/* Inputs Card */}
          <div className="calc-inputs glass-panel">
            <div className="currency-toggle">
              <span style={{ fontWeight: 800, marginLeft: '1rem', color: 'var(--color-text)' }}>
                {t('calc_currency_label')}
              </span>
              <button 
                className={`currency-btn ${currency === 'EGP' ? 'active' : ''}`}
                onClick={() => handleCurrencyChange('EGP')}
              >
                {lang === 'ar' ? 'جنيه مصري (ج.م)' : 'Egyptian Pound (EGP)'}
              </button>
              <button 
                className={`currency-btn ${currency === 'SAR' ? 'active' : ''}`}
                onClick={() => handleCurrencyChange('SAR')}
              >
                {lang === 'ar' ? 'ريال سعودي (ر.س)' : 'Saudi Riyal (SAR)'}
              </button>
              <button 
                className={`currency-btn ${currency === 'USD' ? 'active' : ''}`}
                onClick={() => handleCurrencyChange('USD')}
              >
                {lang === 'ar' ? 'دولار أمريكي ($)' : 'US Dollar ($)'}
              </button>
            </div>

            {/* Input 1: Spend */}
            <div className="input-group">
              <div className="input-label-row">
                <span>{t('calc_spend_label')}</span>
                <span className="input-val">{formatNumber(spend) + config.symbol}</span>
              </div>
              <input 
                type="range" 
                min={config.minSpend} 
                max={config.maxSpend} 
                step={config.step} 
                value={spend} 
                onChange={(e) => setSpend(parseInt(e.target.value))}
              />
            </div>

            {/* Input 2: Current ROAS */}
            <div className="input-group">
              <div className="input-label-row">
                <span>{t('calc_current_roas_label')}</span>
                <span className="input-val">X{currentRoas.toFixed(1)}</span>
              </div>
              <input 
                type="range" 
                min="1.0" 
                max="5.0" 
                step="0.1" 
                value={currentRoas} 
                onChange={(e) => setCurrentRoas(parseFloat(e.target.value))}
              />
            </div>

            {/* Input 3: Target ROAS */}
            <div className="input-group">
              <div className="input-label-row">
                <span>{t('calc_target_roas_label')}</span>
                <span className="input-val" style={{ color: 'var(--color-success)' }}>X{targetRoas.toFixed(1)}</span>
              </div>
              <input 
                type="range" 
                min="4.0" 
                max="10.0" 
                step="0.2" 
                value={targetRoas} 
                onChange={(e) => setTargetRoas(parseFloat(e.target.value))}
              />
            </div>
          </div>

          {/* Results Card */}
          <div className="calc-results glass-panel">
            <div className="result-main">
              <span className="result-main-label">{t('calc_result_net_label')}</span>
              <div className="result-main-val text-gradient-green">
                +{formatNumber(Math.round(netProfitIncrease)) + config.symbol}
              </div>
            </div>

            <div className="results-grid">
              <div className="result-box">
                <span className="result-box-label">{t('calc_result_current_rev')}</span>
                <div className="result-box-val" style={{ color: 'var(--color-text-muted)' }}>
                  {formatNumber(Math.round(currentRev)) + config.symbol}
                </div>
              </div>
              <div className="result-box">
                <span className="result-box-label">{t('calc_result_target_rev')}</span>
                <div className="result-box-val text-gradient-cyan">
                  {formatNumber(Math.round(targetRev)) + config.symbol}
                </div>
              </div>
            </div>

            {/* Visual Dynamic Comparison Chart */}
            <div className="comparison-chart">
              {/* Current Rev Bar */}
              <div className="comparison-bar-container">
                <div className="comparison-bar-label">
                  <span>{t('calc_bar_current')}</span>
                  <span className="comparison-bar-val">{formatNumber(Math.round(currentRev)) + config.symbol}</span>
                </div>
                <div className="comparison-bar-bg">
                  <div 
                    className="comparison-bar-fill" 
                    style={{ 
                      width: `${currentWidthPercent}%`, 
                      background: 'linear-gradient(90deg, #475569 0%, #64748b 100%)' 
                    }}
                  ></div>
                </div>
              </div>

              {/* Target Rev Bar */}
              <div className="comparison-bar-container">
                <div className="comparison-bar-label">
                  <span>{t('calc_bar_target')}</span>
                  <span className="comparison-bar-val" style={{ color: 'var(--color-accent)' }}>
                    {formatNumber(Math.round(targetRev)) + config.symbol}
                  </span>
                </div>
                <div className="comparison-bar-bg">
                  <div 
                    className="comparison-bar-fill" 
                    style={{ 
                      width: `${targetWidthPercent}%`, 
                      background: 'linear-gradient(90deg, var(--color-primary) 0%, var(--color-accent) 100%)',
                      boxShadow: 'var(--shadow-glow-cyan)'
                    }}
                  ></div>
                </div>
              </div>

              {/* Net Profit Increase Bar */}
              <div className="comparison-bar-container">
                <div className="comparison-bar-label">
                  <span>{t('calc_bar_net')}</span>
                  <span className="comparison-bar-val" style={{ color: 'var(--color-success)' }}>
                    +{formatNumber(Math.round(netProfitIncrease)) + config.symbol}
                  </span>
                </div>
                <div className="comparison-bar-bg">
                  <div 
                    className="comparison-bar-fill" 
                    style={{ 
                      width: `${netProfitPercent}%`, 
                      background: 'linear-gradient(90deg, rgba(0, 255, 135, 0.6) 0%, var(--color-success) 100%)',
                      boxShadow: 'var(--shadow-glow-green)'
                    }}
                  ></div>
                </div>
              </div>
            </div>

            <p className="calc-notice">
              {t('calc_notice')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
