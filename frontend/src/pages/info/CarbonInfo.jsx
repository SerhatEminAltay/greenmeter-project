import React from "react";
import { useNavigate } from "react-router-dom";

export default function CarbonInfo() {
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

        .highlight-box {
          margin: 28px 0;
          padding: 18px 20px;
          background: #ecfdf5;
          border-left: 5px solid #10b981;
          border-radius: 10px;
        }

        .highlight-box p {
          margin: 0;
          font-size: 1rem;
          color: #065f46;
        }

        .formula-box {
          background: #f3f4f6;
          padding: 14px 20px;
          border-radius: 8px;
          font-family: monospace;
          font-size: 1.1rem;
          margin: 16px 0;
        }

        .ref-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 12px;
          font-size: 0.95rem;
        }

        .ref-table th {
          background: #d1fae5;
          padding: 10px;
          text-align: left;
        }

        .ref-table td {
          padding: 10px;
          border-bottom: 1px solid #e5e7eb;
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

      <h1>Karbon Ayak İzi Nedir?</h1>
      <p>
        Karbon ayak izi, bireylerin, kurumların veya ülkelerin faaliyetleri sonucu
        atmosfere salınan toplam sera gazı miktarını ifade eder. Genellikle kilogram (kg)
        veya ton (t) cinsinden CO₂ eşdeğeri (CO₂e) ile ölçülür. Karbondioksit (CO₂),
        metan (CH₄) ve diazot monoksit (N₂O) gibi farklı sera gazları bu ölçüme dahildir.
      </p>

      <div className="highlight-box">
        <p>
          Bu platformdaki hesaplama aracı, <strong>GHG Protocol</strong> yaklaşımını temel alan
          sadeleştirilmiş bir <strong>ön değerlendirme modelidir</strong>. Sistem, temel emisyon
          kaynaklarını dikkate alarak kullanıcıya yaklaşık karbon etkisini göstermek, yüksek etkili
          alanları belirlemek ve farkındalık oluşturmak amacıyla geliştirilmiştir.
          <strong> Resmi karbon envanteri, bağımsız doğrulanmış raporlama veya yasal beyan yerine geçmez.</strong>
        </p>
      </div>

      <h3>Neden Önemlidir?</h3>
      <ul>
        <li>İklim değişikliğinin temel nedenlerinden biridir.</li>
        <li>Karar vericiler için sürdürülebilirlik hedeflerine ulaşmada kritik rol oynar.</li>
        <li>Bireylerin ve kurumların çevresel etkisini somutlaştırarak farkındalık yaratır.</li>
        <li>Azaltım önceliklerini belirlemek için başlangıç noktası oluşturur.</li>
      </ul>

      <h3>Hesaplama Yöntemi</h3>
      <p>
        Sistemde kullanılan temel formül, <strong>GHG Protocol</strong> tarafından önerilen
        standart yaklaşıma dayanmaktadır:
      </p>
      <div className="formula-box">
        Emisyon (kgCO₂e) = Aktivite Verisi × Emisyon Faktörü
      </div>
      <p>
        Kullanılan emisyon faktörleri; ülke, yıl, enerji karışımı, ulaşım türü ve metodolojiye
        göre değişebileceğinden, bu platformda uluslararası kaynaklardaki ortalama referans
        değerler esas alınmıştır.
      </p>

      <h3>Kullanılan Emisyon Faktörleri</h3>
      <p style={{ fontSize: "0.95rem", color: "#6b7280" }}>
        Bu tabloda verilen emisyon faktörleri, proje kapsamında sadeleştirilmiş ön değerlendirme modeli için seçilmiş yaklaşık referans değerlerdir. 
        Gerçek uygulamalarda ülke, yıl, araç tipi, yakıt içeriği, enerji karışımı ve kurum özelindeki faaliyet verilerine göre farklı katsayılar kullanılabilir.
      </p>
      <table className="ref-table">
        <thead>
          <tr>
            <th>Kategori</th>
            <th>Emisyon Faktörü</th>
            <th>Kaynak</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Elektrik — Türkiye grid</td><td>0,400 kgCO₂/kWh</td><td>IEA, 2023</td></tr>
          <tr><td>Doğalgaz</td><td>2,04 kgCO₂/m³</td><td>DEFRA, 2023</td></tr>
          <tr><td>Benzinli araç</td><td>0,170 kgCO₂/km</td><td>DEFRA, 2023</td></tr>
          <tr><td>Dizel araç</td><td>0,168 kgCO₂/km</td><td>DEFRA, 2023</td></tr>
          <tr><td>Elektrikli araç</td><td>0,053 kgCO₂/km</td><td>DEFRA, 2023</td></tr>
          <tr><td>Toplu taşıma</td><td>0,089 kgCO₂/km</td><td>DEFRA, 2023</td></tr>
          <tr><td>Uçuş (kısa/orta mesafe)</td><td>0,255 kgCO₂/km</td><td>DEFRA, 2023</td></tr>
          <tr><td>Kırmızı et</td><td>27,0 kgCO₂e/kg</td><td>IPCC AR6, 2022</td></tr>
          <tr><td>Evsel / Kurumsal Atık</td><td>0,467 kgCO₂/kg</td><td>DEFRA, 2023</td></tr>
          <tr><td>Benzin (litre bazlı, Scope 1)</td><td>2,35 kgCO₂/lt</td><td>DEFRA, 2023</td></tr>
          <tr><td>Dizel (litre bazlı, Scope 1)</td><td>2,50 kgCO₂/lt</td><td>DEFRA, 2023</td></tr>
        </tbody>
      </table>

      <h3>Bireysel mi, Kurumsal mı?</h3>
      <ul>
        <li>
          <strong>Bireysel hesaplama:</strong> Elektrik, doğalgaz, araç kullanımı, uçuş,
          beslenme ve evsel atık bazlı yıllık emisyon tahmini. Sonuçlar Türkiye ortalaması
          (~6 tCO₂e/yıl, IEA 2023) ve küresel ortalama (~4,7 tCO₂e/yıl, IPCC AR6 2022)
          ile kıyaslanır.
        </li>
        <li>
          <strong>Kurumsal hesaplama:</strong> GHG Protocol'ün Scope 1 / 2 / 3 çerçevesine
          göre tesis enerjisi, araç filosu, çalışan ulaşımı, iş seyahatleri ve kurumsal
          atık bazlı hesaplama.
        </li>
      </ul>

      <h3>Sonuçları Nasıl Yorumlamalıyım?</h3>
      <p>
        Kurumsal hesaplamada ise Scope 1, 2 ve 3 kırılımı ayrı ayrı gösterilerek, hangi alanlarda daha fazla emisyonunuz olduğunu görmenizi sağlar. 
        Bireysel hesaplamada ise yıllık toplam karbon ayak iziniz, Türkiye ve dünya ortalamalarıyla karşılaştırılarak, hangi alanlarda daha fazla 
        etkili olduğunuz konusunda genel bir fikir verir.
      </p>
      <p>
        Bu nedenle sonuçlar kesin bir karbon raporu olarak değil, yaklaşık yıllık CO₂e tahmini
        ve başlangıç düzeyinde karar destek çıktısı olarak değerlendirilmelidir.
      </p>

      <button className="cta-button" onClick={() => navigate("/carbon")}>
        Karbon Ayak İzi Hesaplamaya Başla
      </button>
    </div>
  );
}