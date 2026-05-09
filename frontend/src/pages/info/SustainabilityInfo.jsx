import React from "react";
import { useNavigate } from "react-router-dom";

export default function SustainabilityInfo() {
  const navigate = useNavigate();

  return (
    <div className="info-wrapper">
      <style>{`
        .info-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          color: #1f2937;
          background-color: #ffffff;
          line-height: 1.8;
        }

        .info-wrapper h1 {
          font-size: 2.6rem;
          color: #059669;
          margin-bottom: 24px;
        }

        .info-wrapper h3 {
          font-size: 1.4rem;
          color: #065f46;
          margin-top: 32px;
          margin-bottom: 12px;
        }

        .info-wrapper p {
          font-size: 1.05rem;
          margin-bottom: 18px;
        }

        .info-wrapper ul {
          padding-left: 20px;
        }

        .info-wrapper li::marker {
          color: #10b981;
        }

        .cta-button {
          margin-top: 40px;
          padding: 14px 28px;
          background: #10b981;
          color: white;
          font-weight: bold;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          cursor: pointer;
        }

        .cta-button:hover {
          background: #059669;
        }
      `}</style>

      <h1>Sürdürülebilirlik Testi Nedir?</h1>
      <p>
        Sürdürülebilirlik testi, bireylerin veya kurumların günlük yaşamlarındaki çevresel etkilerini fark etmelerine yardımcı olan bir farkındalık ölçüm aracıdır.
        Bu test sayesinde, çevreye duyarlı yaşam tarzı alışkanlıklarınızın düzeyini ölçebilir ve gelişim alanlarınızı belirleyebilirsiniz.
      </p>

      <h3>Testin Amacı</h3>
      <ul>
        <li>Çevresel farkındalığı artırmak ve bireyleri bilinçlendirmek</li>
        <li>Günlük hayattaki tüketim, ulaşım ve enerji alışkanlıklarını değerlendirmek</li>
        <li>Katılımcılara sürdürülebilir yaşam konusunda kişiselleştirilmiş geri bildirimler sunmak</li>
        <li>Toplum genelinde çevre dostu yaşam biçimlerinin yaygınlaştırılmasına katkı sağlamak</li>
      </ul>

      <h3>Kimler Katılmalı?</h3>
      <p>
        Test, çevreye duyarlı olmak isteyen her birey için tasarlanmıştır. Öğrenciler, çalışanlar, kurum temsilcileri ve hatta aileler, 
        sürdürülebilir yaşam ilkelerine ne kadar uygun davrandıklarını görmek ve iyileştirme alanlarını keşfetmek amacıyla bu testi çözebilir.
        Kurumsal kullanıcılar için ise çalışan farkındalığını artırmak ve sürdürülebilirlik politikalarını desteklemek açısından faydalıdır.
      </p>

      <h3>Testin Uygulanışı</h3>
      <p>
        Soru bazlı yapı sayesinde kullanıcılar alışkanlıklarını 1 ila 5 arasında puanlayarak değerlendirir. Sistem, verilen yanıtları analiz ederek toplam puanı hesaplar ve
        sonuçta genel bir değerlendirme mesajı sunar. Bu mesaj, kullanıcıya sürdürülebilirlik açısından nerede durduğunu ve nasıl gelişebileceğini gösterir.
      </p>

      <button className="cta-button" onClick={() => navigate("/sustainability")}>
        Sürdürülebilirlik Testine Başla
      </button>
    </div>
  );
}
