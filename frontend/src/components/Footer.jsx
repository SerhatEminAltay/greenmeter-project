import React, { useState } from 'react';
import { Link } from 'react-router-dom';


export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      <style jsx>{`
        .footer {
          background: linear-gradient(135deg, #1f2937 0%, #111827 50%, #0f172a 100%);
          color: #f9fafb;
          position: relative;
          overflow: hidden;
          margin-top: 80px;
        }

        .footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent 0%, #10b981 50%, transparent 100%);
        }

        .footer::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="footerPattern" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="rgba(16,185,129,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23footerPattern)"/></svg>') repeat;
          pointer-events: none;
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 20px 20px;
          position: relative;
          z-index: 2;
        }

        .footer-main {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 40px;
          margin-bottom: 40px;
        }

        .footer-section {
          animation: fadeInUp 0.6s ease-out;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .footer-brand {
          max-width: 350px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
          text-decoration: none;
          color: inherit;
        }

        .footer-logo-icon {
          font-size: 2.5rem;
          filter: drop-shadow(0 4px 8px rgba(16, 185, 129, 0.3));
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .footer-logo-text {
          font-size: 1.8rem;
          font-weight: 800;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-description {
          color: #d1d5db;
          line-height: 1.7;
          margin-bottom: 24px;
          font-size: 1rem;
        }

        .social-links {
          display: flex;
          gap: 16px;
          margin-bottom: 24px;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          background: rgba(16, 185, 129, 0.1);
          border-radius: 12px;
          color: #10b981;
          text-decoration: none;
          font-size: 1.4rem;
          transition: all 0.3s ease;
          border: 1px solid rgba(16, 185, 129, 0.2);
          position: relative;
          overflow: hidden;
        }

        .social-link::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #10b981, #059669);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .social-link:hover::before {
          opacity: 1;
        }

        .social-link:hover {
          transform: translateY(-4px) scale(1.1);
          box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);
          color: white;
        }

        .social-link span {
          position: relative;
          z-index: 2;
        }

        .footer-section-title {
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 20px;
          color: #f9fafb;
          position: relative;
          padding-bottom: 8px;
        }

        .footer-section-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 2px;
          background: linear-gradient(135deg, #10b981, #059669);
          border-radius: 1px;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 12px;
        }

        .footer-link {
          color: #d1d5db;
          text-decoration: none;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 0;
          position: relative;
        }

        .footer-link::before {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 1px;
          background: linear-gradient(135deg, #10b981, #059669);
          transition: width 0.3s ease;
        }

        .footer-link:hover::before {
          width: 100%;
        }

        .footer-link:hover {
          color: #10b981;
          transform: translateX(8px);
        }

        .footer-link-icon {
          font-size: 0.8rem;
          opacity: 0.7;
        }

        .newsletter-section {
          background: rgba(16, 185, 129, 0.05);
          padding: 24px;
          border-radius: 16px;
          border: 1px solid rgba(16, 185, 129, 0.1);
        }

        .newsletter-form {
          display: flex;
          flex-wrap: wrap; /* Eklendi */
          gap: 12px;
          margin-top: 16px;
        }

        .newsletter-input {
          flex: 1;
          padding: 12px 16px;
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.1);
          color: #f9fafb;
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }

        .newsletter-input::placeholder {
          color: #9ca3af;
        }

        .newsletter-input:focus {
          outline: none;
          border-color: #10b981;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
          background: rgba(255, 255, 255, 0.15);
        }

        .newsletter-button {
          padding: 12px 24px;
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .newsletter-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);
          background: linear-gradient(135deg, #059669, #047857);
        }

        .newsletter-success {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #10b981;
          font-size: 0.9rem;
          margin-top: 12px;
          animation: slideInUp 0.3s ease-out;
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .contact-info {
          color: #d1d5db;
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          padding: 8px 0;
          transition: all 0.3s ease;
        }

        .contact-item:hover {
          color: #10b981;
          transform: translateX(4px);
        }

        .contact-icon {
          width: 20px;
          text-align: center;
          color: #10b981;
        }

        .footer-bottom {
          border-top: 1px solid rgba(16, 185, 129, 0.1);
          padding-top: 30px;
          display: flex;
          justify-content: between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .footer-copyright {
          color: #9ca3af;
          font-size: 0.9rem;
          flex: 1;
        }

        .footer-bottom-links {
          display: flex;
          gap: 24px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .footer-bottom-link {
          color: #9ca3af;
          text-decoration: none;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .footer-bottom-link:hover {
          color: #10b981;
        }

        .stats-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }

        .stat-item {
          text-align: center;
          padding: 16px;
          background: rgba(16, 185, 129, 0.05);
          border-radius: 12px;
          border: 1px solid rgba(16, 185, 129, 0.1);
        }

        .stat-number {
          font-size: 1.5rem;
          font-weight: 800;
          color: #10b981;
          display: block;
        }

        .stat-label {
          font-size: 0.8rem;
          color: #9ca3af;
          margin-top: 4px;
        }

        @media (max-width: 768px) {
          .footer-container {
            padding: 40px 16px 20px;
          }

          .footer-main {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .newsletter-form {
            flex-direction: column;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }

          .footer-bottom-links {
            justify-content: center;
          }

          .stats-section {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-main">
            {/* Brand Section */}
            <div className="footer-section footer-brand">
              <Link to="/" className="footer-logo">
                <span className="footer-logo-icon">🍃</span>
                <span className="footer-logo-text">GreenMeter</span>
              </Link>
              <p className="footer-description">
                Sürdürülebilir bir gelecek için çevresel etkilerinizi ölçün, analiz edin ve azaltın.
                Bireysel ve kurumsal karbon ayak izinizi hesaplayın, çevre dostu alışkanlıklar edinin.
              </p>
              {/*<div className="social-links">
                <a href="#" className="social-link" aria-label="Twitter"><span>🐦</span></a>
                <a href="#" className="social-link" aria-label="LinkedIn"><span>💼</span></a>
                <a href="#" className="social-link" aria-label="Instagram"><span>📷</span></a>
                <a href="#" className="social-link" aria-label="YouTube"><span>🎥</span></a>
              </div> ileride belki burası aktifleştirilir sosyal medya hesapları için falan*/ }
              <div className="stats-section">
                <div className="stat-item"><span className="stat-number">15K+</span><span className="stat-label">Aktif Kullanıcı</span></div>
                <div className="stat-item"><span className="stat-number">89K</span><span className="stat-label">Hesaplanan CO₂</span></div>
                <div className="stat-item"><span className="stat-number">156</span><span className="stat-label">Şirket Ortağı</span></div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h3 className="footer-section-title">Hızlı Erişim</h3>
              <ul className="footer-links">
                <li><Link to="/info/carbon" className="footer-link"><span className="footer-link-icon">🌿</span>Karbon Ayak İzi</Link></li>
                <li><Link to="/info/greenmetric" className="footer-link"><span className="footer-link-icon">📊</span>GreenMetric</Link></li>
                <li><Link to="/info/leed" className="footer-link"><span className="footer-link-icon">🏢</span>LEED Sertifikasyonu</Link></li>
                <li><Link to="/info/sustainability" className="footer-link"><span className="footer-link-icon">🧪</span>Sürdürülebilirlik Testi</Link></li>
                <li><Link to="/counters" className="footer-link"><span className="footer-link-icon">🌍</span>Dünya Sayaçları</Link></li>
                <li><Link to="/faq" className="footer-link"><span className="footer-link-icon">❓</span>Sık Sorulan Sorular</Link></li>
              </ul>
            </div>

            {/* Information Links */}
            <div className="footer-section">
              <h3 className="footer-section-title">Bilgi Merkezi</h3>
              <ul className="footer-links">
                <li><Link to="/info/water" className="footer-link"><span className="footer-link-icon">💧</span>Su Tasarrufu</Link></li>
                <li><Link to="/info/climate" className="footer-link"><span className="footer-link-icon">🌡️</span>İklim Değişikliği</Link></li>
                <li><Link to="/info/transport" className="footer-link"><span className="footer-link-icon">🚌</span>Sürdürülebilir Ulaşım</Link></li>
                <li><Link to="/info/efficiency" className="footer-link"><span className="footer-link-icon">⚡</span>Enerji Verimliliği</Link></li>
                <li><Link to="/info/buildings" className="footer-link"><span className="footer-link-icon">🏗️</span>Yeşil Binalar</Link></li>
                <li><Link to="/info/zerowaste" className="footer-link"><span className="footer-link-icon">🗂️</span>Sıfır Atık</Link></li>
              </ul>
            </div>

            {/* Newsletter & Contact */}
            <div className="footer-section">
              <h3 className="footer-section-title">İletişim & Haberler</h3>
              <div className="contact-info">
                <div className="contact-item"><span className="contact-icon">📧</span>info@greenmeter.com</div>
                <div className="contact-item"><span className="contact-icon">📞</span>+90 (212) 555 0123</div>
                <div className="contact-item"><span className="contact-icon">📍</span>İstanbul, Türkiye</div>
              </div>
              <div className="newsletter-section">
                <h4 style={{ margin: '0 0 8px 0', fontSize: '1rem', color: '#f9fafb' }}>📬 Bülten Aboneliği</h4>
                <p style={{ margin: '0 0 16px 0', fontSize: '0.9rem', color: '#d1d5db' }}>Sürdürülebilirlik haberleri ve ipuçları alın</p>
                <form className="newsletter-form" onSubmit={handleSubscribe}>
                  <input type="email" className="newsletter-input" placeholder="E-posta adresiniz" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  <button type="submit" className="newsletter-button">Abone Ol</button>
                </form>
                {isSubscribed && (
                  <div className="newsletter-success"><span>✅</span>Başarıyla abone oldunuz!</div>
                )}
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-copyright">
              © {currentYear} GreenMeter. Tüm hakları saklıdır. 🌱 Sürdürülebilir bir gelecek için.
            </div>
            <ul className="footer-bottom-links">
              <li><Link to="/privacy-policy" className="footer-bottom-link">Gizlilik Politikası</Link></li>
              <li><Link to="/terms" className="footer-bottom-link">Kullanım Şartları</Link></li>
              <li><Link to="/cookies" className="footer-bottom-link">Çerez Politikası</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
