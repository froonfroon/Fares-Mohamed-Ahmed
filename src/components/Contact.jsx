import React, { useState, useContext } from 'react';
import { Phone, Mail, MessageSquare, Send } from 'lucide-react';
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

export default function Contact() {
  const { lang, t, currency } = useContext(AppContext);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: 'opt1',
    message: ''
  });

  const [selectedPlatforms, setSelectedPlatforms] = useState({
    meta: false,
    google: false,
    tiktok: false,
    snapchat: false
  });

  const [status, setStatus] = useState({ type: '', msg: '' });
  const [isSending, setIsSending] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlatformToggle = (platform) => {
    setSelectedPlatforms(prev => ({ ...prev, [platform]: !prev[platform] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: '', msg: '' });

    const { name, email, phone, budget, message } = formData;
    
    // Basic validation
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setStatus({ 
        type: 'error', 
        msg: t('contact_status_error') 
      });
      return;
    }

    setIsSending(true);

    // Simulate sending (1.8s)
    setTimeout(() => {
      setIsSending(false);
      setStatus({
        type: 'success',
        msg: t('contact_status_success')
      });

      // Prepare platforms text
      const platformsList = [];
      if (selectedPlatforms.meta) platformsList.push('Meta Ads');
      if (selectedPlatforms.google) platformsList.push('Google Ads');
      if (selectedPlatforms.tiktok) platformsList.push('TikTok');
      if (selectedPlatforms.snapchat) platformsList.push('Snapchat');
      
      const platformsStr = platformsList.length > 0 
        ? platformsList.join(' & ') 
        : (lang === 'ar' ? 'كل المنصات' : 'All Channels');

      // Resolve budget label for WhatsApp
      let budgetLabel = '';
      const currKey = currency.toLowerCase();
      if (budget === 'opt1') budgetLabel = t(`contact_form_budget_opt1_${currKey}`);
      else if (budget === 'opt2') budgetLabel = t(`contact_form_budget_opt2_${currKey}`);
      else if (budget === 'opt3') budgetLabel = t(`contact_form_budget_opt3_${currKey}`);
      else budgetLabel = budget;

      // Generate localized WhatsApp text message with clean, premium layout
      const whatsappText = lang === 'ar'
        ? `🚀 *طلب استشارة إعلانية جديدة - وكالة Contix*\n` +
          `--------------------------------------------\n\n` +
          `👤 *بيانات العميل:*\n` +
          `• *الاسم الكامل:* ${name}\n` +
          `• *رقم الهاتف:* ${phone}\n` +
          `• *البريد الإلكتروني:* ${email}\n\n` +
          `💼 *تفاصيل المشروع:*\n` +
          `• *الميزانية الشهرية المقدرة:* ${budgetLabel}\n` +
          `• *المنصات الإعلانية المستهدفة:* ${platformsStr}\n` +
          `• *رابط الموقع / تفاصيل المتجر:*\n${message}\n\n` +
          `--------------------------------------------\n` +
          `🔗 تم إرسال هذا الطلب تلقائياً عبر موقعك الشخصي.`
        : `🚀 *New Advertising Consultation Request - Contix Agency*\n` +
          `--------------------------------------------\n\n` +
          `👤 *Client Information:*\n` +
          `• *Full Name:* ${name}\n` +
          `• *Phone Number:* ${phone}\n` +
          `• *Email Address:* ${email}\n\n` +
          `💼 *Project Details:*\n` +
          `• *Estimated Monthly Budget:* ${budgetLabel}\n` +
          `• *Target Ad Platforms:* ${platformsStr}\n` +
          `• *Website URL / Project Details:*\n${message}\n\n` +
          `--------------------------------------------\n` +
          `🔗 Sent automatically via your portfolio.`;
      
      const encodedText = encodeURIComponent(whatsappText);
      const whatsappUrl = `https://wa.me/201018431738?text=${encodedText}`;

      // Open WhatsApp chat
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1000);

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        budget: 'opt1',
        message: ''
      });
      setSelectedPlatforms({
        meta: false,
        google: false,
        tiktok: false,
        snapchat: false
      });
    }, 1800);
  };

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container contact-grid">
        {/* Info Column */}
        <div className="contact-info">
          <div className="badge">
            <MessageSquare size={14} /> {t('contact_badge')}
          </div>
          <h2>{t('contact_title')}</h2>
          <p className="contact-description">
            {t('contact_desc')}
          </p>
 
          <div className="contact-card-box">
            <a href="tel:201018431738" className="contact-detail">
              <div className="contact-detail-icon">
                <Phone size={20} />
              </div>
              <div className="contact-detail-content">
                <h4>{t('contact_lbl_phone')}</h4>
                <p dir="ltr">+20 101 843 1738</p>
              </div>
            </a>
 
            <a href="mailto:fm2022136@gmail.com" className="contact-detail">
              <div className="contact-detail-icon">
                <Mail size={20} />
              </div>
              <div className="contact-detail-content">
                <h4>{t('contact_lbl_email')}</h4>
                <p dir="ltr">fm2022136@gmail.com</p>
              </div>
            </a>
 
            <a 
              href="https://www.facebook.com/profile.php?id=61578523535615&locale=ar_AR" 
              className="contact-detail"
              target="_blank"
              rel="noreferrer"
            >
              <div className="contact-detail-icon">
                <FacebookIcon size={20} />
              </div>
              <div className="contact-detail-content">
                <h4>{lang === 'ar' ? 'فيسبوك' : 'Facebook'}</h4>
                <p dir="ltr">Fares Mohamed</p>
              </div>
            </a>
 
            <a 
              href="https://www.linkedin.com/in/fares-mohamed-0b12413b2?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
              className="contact-detail"
              target="_blank"
              rel="noreferrer"
            >
              <div className="contact-detail-icon">
                <LinkedinIcon size={20} />
              </div>
              <div className="contact-detail-content">
                <h4>{lang === 'ar' ? 'لينكد إن' : 'LinkedIn'}</h4>
                <p dir="ltr">Fares Mohamed</p>
              </div>
            </a>
          </div>
        </div>
 
        {/* Lead Form Column */}
        <div className="contact-form-container glass-panel">
          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div>
              <label htmlFor="name">{t('contact_form_name')}</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                placeholder={lang === 'ar' ? 'أحمد محمد' : 'John Doe'}
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
 
            {/* Phone */}
            <div>
              <label htmlFor="phone">{t('contact_form_phone')}</label>
              <input 
                type="tel" 
                id="phone" 
                name="phone" 
                placeholder={lang === 'ar' ? '+966 50 000 0000' : '+1 234 567 8900'}
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>
 
            {/* Email */}
            <div className="form-full-width">
              <label htmlFor="email">{t('contact_form_email')}</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                placeholder="name@company.com"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
 
            {/* Budget */}
            <div className="form-full-width">
              <label htmlFor="budget">{t('contact_form_budget')}</label>
              <select 
                id="budget" 
                name="budget" 
                value={formData.budget}
                onChange={handleInputChange}
              >
                <option value="opt1">{t(`contact_form_budget_opt1_${currency.toLowerCase()}`)}</option>
                <option value="opt2">{t(`contact_form_budget_opt2_${currency.toLowerCase()}`)}</option>
                <option value="opt3">{t(`contact_form_budget_opt3_${currency.toLowerCase()}`)}</option>
              </select>
            </div>

            {/* Platform Selection */}
            <div className="form-full-width">
              <label style={{ marginBottom: '0.75rem' }}>{t('contact_form_platforms')}</label>
              <div className="checkbox-grid">
                <label className={`checkbox-label ${selectedPlatforms.meta ? 'checked' : ''}`}>
                  <input 
                    type="checkbox" 
                    checked={selectedPlatforms.meta} 
                    onChange={() => handlePlatformToggle('meta')}
                  />
                  <span>Meta Ads</span>
                </label>

                <label className={`checkbox-label ${selectedPlatforms.google ? 'checked' : ''}`}>
                  <input 
                    type="checkbox" 
                    checked={selectedPlatforms.google} 
                    onChange={() => handlePlatformToggle('google')}
                  />
                  <span>Google Ads</span>
                </label>

                <label className={`checkbox-label ${selectedPlatforms.tiktok ? 'checked' : ''}`}>
                  <input 
                    type="checkbox" 
                    checked={selectedPlatforms.tiktok} 
                    onChange={() => handlePlatformToggle('tiktok')}
                  />
                  <span>TikTok Ads</span>
                </label>

                <label className={`checkbox-label ${selectedPlatforms.snapchat ? 'checked' : ''}`}>
                  <input 
                    type="checkbox" 
                    checked={selectedPlatforms.snapchat} 
                    onChange={() => handlePlatformToggle('snapchat')}
                  />
                  <span>Snapchat Ads</span>
                </label>
              </div>
            </div>

            {/* Project description */}
            <div className="form-full-width">
              <label htmlFor="message">{t('contact_form_msg')}</label>
              <textarea 
                id="message" 
                name="message" 
                rows="4" 
                placeholder={t('contact_form_msg_placeholder')}
                value={formData.message}
                onChange={handleInputChange}
                required
              ></textarea>
            </div>

            {/* Status alerts */}
            {status.msg && (
              <div className={`form-status ${status.type}`}>
                {status.msg}
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit" 
              className="btn btn-primary form-full-width"
              disabled={isSending}
              style={{ padding: '0.95rem' }}
            >
              {isSending ? (
                <>
                  {t('contact_form_btn_sending')}
                  <span style={{ display: 'inline-block', width: '12px', height: '12px', border: '2px solid #fff', borderTop: '2px solid transparent', borderRadius: '50%', animation: 'spin 0.6s linear infinite', marginRight: '0.5rem', marginLeft: '0.5rem' }}></span>
                </>
              ) : (
                <>
                  {t('contact_form_btn_submit')} <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
      
      {/* Basic Keyframe Injection for Button Loader Spin */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
