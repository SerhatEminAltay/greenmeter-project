import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ EKLENDİ

// InfoCard Component (Değişiklik yok)
const InfoCard = ({ title, content, icon }) => (
  <div className="info-card">
    <div className="card-icon">{icon}</div>
    <h3>{title}</h3>
    <p>{content}</p>
  </div>
);

// CounterSection Component (Değişiklik yok)
const CounterSection = () => (
  <div className="counter-section">
    <h2>Etki Göstergelerimiz</h2>
    <div className="counter-grid">
      <div className="counter-card">
        <div className="counter-number">15,847</div>
        <div className="counter-label">Hesaplanan Karbon Ayak İzi</div>
      </div>
      <div className="counter-card">
        <div className="counter-number">2,341</div>
        <div className="counter-label">Aktif Kullanıcı</div>
      </div>
      <div className="counter-card">
        <div className="counter-number">89,456</div>
        <div className="counter-label">Tasarruf Edilen CO₂ (kg)</div>
      </div>
    </div>
  </div>
);

// Testimonials Component (Değişiklik yok)
const Testimonials = () => (
  <div className="testimonials-section">
    <h2>Kullanıcı Deneyimleri</h2>
    <div className="testimonials-grid">
      <div className="testimonial-card">
        <div className="testimonial-content">
          "Karbon ayak izimi hesapladıktan sonra yaşam tarzımda önemli değişiklikler yaptım. Platform çok kullanışlı!"
        </div>
        <div className="testimonial-author">- Ayşe K., Öğretmen</div>
      </div>
      <div className="testimonial-card">
        <div className="testimonial-content">
          "Kurumumuzun sürdürülebilirlik hedeflerini belirlemede çok yardımcı oldu. Kesinlikle tavsiye ederim."
        </div>
        <div className="testimonial-author">- Mehmet D., Şirket Müdürü</div>
      </div>
    </div>
  </div>
);

const Home = () => {
  const navigate = useNavigate(); // ✅ EKLENDİ
  return (
    <>
      <style jsx>{`
        /* 🎯 1. GENEL STİL DÜZENLEMELERİ */
        .home-page-wrapper {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          color: #1f2937;
          background-color: #ffffff; /* Sayfanın varsayılan arka planı */
        }

        /* Sabit genişlikli alanlar için container */
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 80px 20px; /* Bölümler arasına dikey boşluk ekler */
        }

        /* 🎯 2. HERO BÖLÜMÜ DÜZENLEMELERİ (TAM GENİŞLİK) */
        .hero-section {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
          padding: 80px 20px; /* Üst ve alt boşluklar, yanlarda mobil için boşluk */
          text-align: center;
          position: relative;
          overflow: hidden;
          /* KALDIRILDI: Negatif margin'ler kaldırıldı, artık tam genişlikte çalışacak */
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>') repeat;
          opacity: 0.3;
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
        }

        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          margin-bottom: 20px;
          background: linear-gradient(45deg, #ffffff, #f0fdf4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          margin-bottom: 40px;
          opacity: 0.95;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .cta-button {
          background: linear-gradient(45deg, #ffffff, #f9fafb);
          color: #059669;
          border: none;
          padding: 16px 32px;
          font-size: 1.1rem;
          font-weight: 600;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        }

        /* 🎯 3. İÇERİK BÖLÜMLERİ STİLLERİ */
        .section-title {
          text-align: center;
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 60px;
          color: #1f2937;
          position: relative;
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 4px;
          background: linear-gradient(45deg, #10b981, #059669);
          border-radius: 2px;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 30px;
        }

        .info-card {
          background: white;
          padding: 40px 30px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          border: 1px solid #f1f5f9;
          position: relative;
          overflow: hidden;
        }

        .info-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(45deg, #10b981, #059669);
        }

        .info-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .card-icon {
          font-size: 3rem;
          margin-bottom: 20px;
        }
        .info-card h3 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 15px;
        }
        .info-card p {
          color: #6b7280;
          line-height: 1.7;
        }

        /* 🎯 4. COUNTER BÖLÜMÜ DÜZENLEMELERİ (TAM GENİŞLİK) */
        .counter-section {
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
          padding: 80px 40px;
          text-align: center;
          /* KALDIRILDI: Negatif margin'ler kaldırıldı. */
        }

        .counter-section h2 {
          font-size: 2.5rem;
          margin-bottom: 50px;
        }

        .counter-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
          max-width: 900px;
          margin: 0 auto;
        }

        .counter-card {
          background: white;
          padding: 40px 20px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        .counter-card:hover {
          transform: translateY(-5px);
        }
        .counter-number {
          font-size: 3rem;
          font-weight: 800;
          color: #059669;
          margin-bottom: 10px;
        }
        .counter-label {
          color: #6b7280;
          font-size: 1.1rem;
        }

        /* Testimonials stilleri aynı */
        .testimonials-section h2 {
          font-size: 2.5rem;
          margin-bottom: 60px;
          position: relative;
        }
        .testimonials-section h2::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 4px;
          background: linear-gradient(45deg, #10b981, #059669);
          border-radius: 2px;
        }
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 40px;
          max-width: 1000px;
          margin: 0 auto;
        }
        .testimonial-card {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          position: relative;
          border: 1px solid #f1f5f9;
        }
        .testimonial-card::before {
          content: '"';
          position: absolute;
          top: -10px;
          left: 30px;
          font-size: 4rem;
          color: #10b981;
          font-weight: bold;
        }
        .testimonial-card:hover {
          transform: translateY(-5px);
        }
        .testimonial-content {
          font-style: italic;
          font-size: 1.1rem;
          color: #4b5563;
          margin-bottom: 20px;
        }
        .testimonial-author {
          font-weight: 600;
          color: #059669;
        }

        /* 🎯 5. RESPONSIVE DÜZENLEMELER */
        @media (max-width: 768px) {
          .container {
            padding: 60px 20px;
          }
          .hero-section, .counter-section {
            padding: 60px 20px;
          }
          .cards-grid, .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* 🎯 6. YENİ JSX YAPISI */}
      <div className="home-page-wrapper">
        {/* Tam Genişlikli Hero Bölümü */}
        <div className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              🌱 Sürdürülebilir Bir Gelecek İçin Adım At!
            </h1>
            <p className="hero-subtitle">
              Bireysel ya da kurumsal çevresel etkinizi görün, karbon ayak izinizi hesaplayın ve sürdürülebilirlik puanınızı artırın.
            </p>
            <button
              className="cta-button"
              onClick={() => navigate("info/carbon")} // ✅ EKLENDİ
            >
              Hemen Hesaplamaya Başla
            </button>
          </div>
        </div>

        {/* Sabit Genişlikli Info Cards Bölümü */}
        <div className="container">
          <div className="info-cards-section">
            <h2 className="section-title">Sürdürülebilirlik Rehberiniz</h2>
            <div className="cards-grid">
              <InfoCard
                icon="🌿"
                title="Karbon Ayak İzinizi Azaltmanın 5 Yolu"
                content="Toplu taşıma kullanın, enerji tasarruflu ampuller tercih edin, geri dönüşüm yapın, gereksiz cihazları kapatın, yerel ürünler tüketin."
              />
              <InfoCard
                icon="🏫"
                title="Yeşil Kampüs Nedir?"
                content="Üniversitelerde çevresel sürdürülebilirliği artıran kampüslerdir. Enerji verimliliği, geri dönüşüm ve sürdürülebilir ulaşımı teşvik eder."
              />
              <InfoCard
                icon="♻️"
                title="Sürdürülebilir Yaşamın Temelleri"
                content="Günlük hayatta enerji, su ve atık konusunda daha bilinçli olmak sürdürülebilirliğe katkı sağlar."
              />
            </div>
          </div>
        </div>

        {/* Tam Genişlikli Counter Bölümü */}
        <CounterSection />

        {/* Sabit Genişlikli Testimonials Bölümü */}
        <div className="container">
          <Testimonials />
        </div>
      </div>
    </>
  );
};

export default Home;