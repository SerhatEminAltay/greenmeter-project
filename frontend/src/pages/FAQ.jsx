import React, { useState } from "react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    { question: "GreenMeter nedir?", answer: "GreenMeter, bireylerin ve kurumların çevresel etkilerini ölçebileceği ve sürdürülebilirlik skorlarını öğrenebileceği bir platformdur." },
    { question: "Kayıt olmadan hesaplama yapabilir miyim?", answer: "Hayır, tüm hesaplamalar kullanıcıya özel saklandığı için giriş yapmanız gerekir." },
    { question: "Üniversite kullanıcıları için farklılık var mı?", answer: "Evet. GreenMetric hesaplama modülü sadece üniversite kullanıcılarına açıktır." },
    { question: "LEED sertifikası simülasyonu neye dayanıyor?", answer: "LEED kategorilerinde belirlenen kriterlere göre puanlama yapılır ve toplam puanla seviye belirlenir." },
    { question: "Karbon ayak izi nasıl hesaplanır?", answer: "Elektrik, gaz, ulaşım ve su tüketimi gibi parametreler doğrultusunda CO2 eşdeğeri kg cinsinden hesaplanır." },
    { question: "Geçmiş hesaplamaları görebilir miyim?", answer: "Giriş yaptıktan sonra profil alanından geçmiş hesaplama testlerinizi görüntüleyebilirsiniz." },
    { question: "Kurumsal kullanıcı olarak nasıl kayıt olurum?", answer: "Kayıt formunda kullanıcı tipi olarak 'Kurumsal' seçerek sistemden faydalanabilirsiniz." },
    { question: "GreenMeter ücretli mi?", answer: "Hayır, tüm temel özellikler ücretsiz olarak sunulmaktadır." },
    { question: "Verilerim güvende mi?", answer: "Evet. Veriler yalnızca kullanıcı hesabınızla ilişkilidir ve dışa aktarılmaz." },
    { question: "GreenMeter hangi ülkelerde kullanılabilir?", answer: "Global bir platformdur, her ülkeden kullanıcıya açıktır." },
    { question: "GreenMeter mobil uyumlu mu?", answer: "Evet, tüm sayfalar mobil uyumlu şekilde responsive olarak tasarlanmıştır." },
    { question: "GreenMetric değerlendirmesi resmi midir?", answer: "Hayır. GreenMeter yalnızca simülasyon sunar, resmi başvurular ilgili kuruluşlara yapılmalıdır." },
    { question: "Sürdürülebilirlik testi sonuçları ne işe yarar?", answer: "Günlük alışkanlıklarınızı analiz eder ve size çevresel öneriler sunar." }
  ];

  return (
    <div className="faq-wrapper">
      <style>{`
        .faq-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 20px;
          font-family: 'Segoe UI', sans-serif;
        }

        .faq-wrapper h1 {
          font-size: 2rem;
          margin-bottom: 32px;
          text-align: center;
          color: #065f46;
        }

        .faq-item {
          border-bottom: 1px solid #e5e7eb;
          padding: 16px 0;
        }

        .faq-question {
          font-weight: 600;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 1.1rem;
          color: #111827;
        }

        .faq-answer-wrapper {
          overflow: hidden;
          max-height: 0;
          opacity: 0;
          transition: all 0.4s ease;
        }

        .faq-answer-wrapper.active {
          max-height: 500px;
          opacity: 1;
        }

        .faq-answer {
          margin-top: 12px;
          color: #4b5563;
          font-size: 0.95rem;
        }
      `}</style>

      <h1>❓ Sıkça Sorulan Sorular</h1>
      {faqs.map((item, index) => (
        <div key={index} className="faq-item">
          <div className="faq-question" onClick={() => toggle(index)}>
            {item.question}
            <span>{openIndex === index ? "▲" : "▼"}</span>
          </div>
          <div className={`faq-answer-wrapper ${openIndex === index ? "active" : ""}`}>
            {openIndex === index && (
              <div className="faq-answer">{item.answer}</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQ;
