import React from "react";
import { useNavigate } from "react-router-dom";

export default function GreenMetricInfo() {
  const navigate = useNavigate();

  return (
    <div className="greenmetric-info-container">
      <style>{`
        .greenmetric-info-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          color: #1f2937;
        }

        .greenmetric-info-container h1 {
          font-size: 2.5rem;
          color: #059669;
          margin-bottom: 20px;
        }

        .greenmetric-info-container h3 {
          font-size: 1.5rem;
          color: #047857;
          margin-top: 32px;
          margin-bottom: 12px;
        }

        .greenmetric-info-container p {
          font-size: 1.1rem;
          line-height: 1.7;
          margin-bottom: 16px;
        }

        .greenmetric-info-container ul {
          padding-left: 24px;
          margin-bottom: 20px;
        }

        .greenmetric-info-container li {
          margin-bottom: 8px;
        }

        .greenmetric-info-container button {
          padding: 14px 28px;
          background: #10b981;
          color: white;
          font-size: 1rem;
          font-weight: bold;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          margin-top: 30px;
        }

        .greenmetric-info-container button:hover {
          background-color: #047857;
        }
      `}</style>

      <h1>GreenMetric Nedir?</h1>
      <p>
        GreenMetric, dünya genelindeki üniversitelerin sürdürülebilirlik performansını değerlendiren kapsamlı bir sıralama sistemidir. UI GreenMetric tarafından başlatılan bu sistem, yükseköğretim kurumlarının çevresel etkilerini azaltmaya yönelik çabalarını ölçer ve teşvik eder.
      </p>
      <p>
        GreenMetric, her yıl dünya genelinden yüzlerce üniversitenin altyapı, enerji kullanımı, atık yönetimi, su tüketimi, ulaşım sistemleri ve eğitim/araştırma faaliyetleri gibi çok yönlü kriterler üzerinden analiz edilmesini sağlar. Böylece üniversiteler arası karşılaştırmalar yapılabilir ve sürdürülebilirlik yolunda daha bilinçli adımlar atılabilir.
      </p>

      <h3>Kategorileri Nelerdir?</h3>
      <ul>
        <li><strong>Altyapı ve Alan Kullanımı (SI):</strong> Kampüs alanı, açık alan oranı, yeşil altyapı gibi faktörleri kapsar.</li>
        <li><strong>Enerji ve İklim Değişikliği (EC):</strong> Yenilenebilir enerji kullanımı, karbon ayak izi ve enerji verimliliği gibi kriterler değerlendirilir.</li>
        <li><strong>Atık Yönetimi (WS):</strong> Geri dönüşüm faaliyetleri, tehlikeli atıkların yönetimi ve atık azaltma stratejileri gibi uygulamaları içerir.</li>
        <li><strong>Su Kullanımı (WR):</strong> Su tasarrufu, arıtma sistemleri ve su tüketimi yönetimi gibi sürdürülebilirlik stratejileri ölçülür.</li>
        <li><strong>Ulaşım (TR):</strong> Sürdürülebilir ulaşım yöntemleri, bisiklet yolları ve araç paylaşımları gibi veriler göz önünde bulundurulur.</li>
        <li><strong>Eğitim ve Araştırma (ED):</strong> Sürdürülebilirlikle ilgili müfredat, araştırma projeleri ve topluluk bilinci oluşturma çalışmaları değerlendirilir.</li>
      </ul>

      <h3>Neden GreenMetric?</h3>
      <p>
        GreenMetric, üniversitelerin sadece akademik başarıları değil aynı zamanda çevreye olan katkılarını da ön plana çıkarır. Bu sistem sayesinde üniversiteler:
      </p>
      <ul>
        <li>Sürdürülebilirlik hedeflerini daha bilinçli planlayabilir,</li>
        <li>Çevre dostu yatırımlarını teşvik edebilir,</li>
        <li>Öğrenci ve personel için daha yaşanabilir kampüs ortamları oluşturabilir,</li>
        <li>Uluslararası sıralamalarda görünürlüklerini artırabilir.</li>
      </ul>

      <p>
        GreenMetric testi yalnızca üniversiteler tarafından yapılabilir ve üniversitenin genel sürdürülebilirlik düzeyini değerlendirmeyi amaçlar.
      </p>

      <button onClick={() => navigate("/greenmetric")}>GreenMetric Hesaplamaya Başla</button>
    </div>
  );
}
