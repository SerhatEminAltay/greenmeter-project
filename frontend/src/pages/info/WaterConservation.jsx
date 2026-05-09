import React from "react";

export default function WaterConservation() {
  return (
    <div className="info-wrapper">
      <style>{`
        .info-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          color: #1f2937;
          line-height: 1.8;
        }

        h1 {
          font-size: 2.4rem;
          color: #059669;
          margin-bottom: 20px;
        }

        h3 {
          font-size: 1.4rem;
          margin-top: 32px;
          margin-bottom: 12px;
          color: #065f46;
        }

        p {
          font-size: 1.05rem;
          margin-bottom: 18px;
        }

        ul {
          padding-left: 20px;
        }

        li::marker {
          color: #10b981;
        }
      `}</style>

      <h1>Su Tasarrufu: Geleceğimizi Korumak İçin Hayati Bir Adım</h1>

      <p>
        Su, yaşamın temelidir. Bitkilerden hayvanlara, insanlardan mikroorganizmalara kadar tüm canlılar yaşamlarını sürdürebilmek için suya ihtiyaç duyar. Ancak her ne kadar dünya yüzeyinin yaklaşık %70’i su ile kaplı olsa da bu suyun %97,5’i tuzlu, yalnızca %2,5’i tatlı sudur. Dahası, bu tatlı suyun da büyük bir kısmı buzullarda, yeraltı kaynaklarında ya da ulaşılması zor alanlarda bulunur. Yani kullanabileceğimiz tatlı su miktarı oldukça sınırlıdır.
      </p>

      <h3>🌍 Küresel Su Krizi ve Gelecek Tehdidi</h3>
      <p>
        Nüfus artışı, sanayileşme, tarımsal üretimde yoğun su kullanımı ve iklim değişikliği, tatlı su kaynaklarının tükenmesini hızlandırmaktadır. Bugün dünya genelinde yaklaşık 2 milyar insan temiz içme suyuna düzenli olarak ulaşamamaktadır. Birleşmiş Milletler’e göre 2040 yılına kadar dünya nüfusunun yarısından fazlası su sıkıntısı çeken bölgelerde yaşayacak.
      </p>

      <h3>💧 Su Tasarrufu Neden Önemli?</h3>
      <ul>
        <li>
          <strong>Doğal kaynakların korunması:</strong> Su, yenilenebilir ama sınırlı bir kaynaktır. Bilinçli kullanım, ekosistemlerin sağlığını korur.
        </li>
        <li>
          <strong>Enerji tasarrufu:</strong> Su arıtma, ısıtma ve dağıtım işlemleri enerji tüketir. Su tasarrufu aynı zamanda enerji tasarrufu da sağlar.
        </li>
        <li>
          <strong>İklim değişikliği ile mücadele:</strong> Az su kullanmak, karbon ayak izimizi azaltmamıza yardımcı olur.
        </li>
        <li>
          <strong>Ekonomik fayda:</strong> Daha az su tüketmek, faturalarda ciddi oranda düşüş sağlar.
        </li>
      </ul>

      <h3>🏠 Evde Alınabilecek Su Tasarrufu Önlemleri</h3>
      <ul>
        <li>Su tasarruflu musluk ve duş başlıkları kullanın. Bu ürünler %50'ye varan su tasarrufu sağlar.</li>
        <li>Diş fırçalarken, tıraş olurken veya bulaşık sabunlarken musluğu kapatın.</li>
        <li>Çamaşır ve bulaşık makinelerini tam dolmadan çalıştırmayın.</li>
        <li>Duş süresini kısaltın. 1 dakikalık kısalma yılda binlerce litre su kazandırır.</li>
        <li>Bozulan musluk ve tesisatları gecikmeden tamir ettirin. Küçük bir sızıntı bile yılda 10.000 litreden fazla su kaybına neden olabilir.</li>
      </ul>

      <h3>🌿 Bahçede ve Tarımda Su Tasarrufu</h3>
      <ul>
        <li>Yağmur suyu toplama sistemleri kurarak doğal su kaynaklarından faydalanın.</li>
        <li>Sabah erken veya akşam geç saatlerde sulama yaparak buharlaşma kaybını azaltın.</li>
        <li>Damla sulama gibi verimli sulama sistemlerini tercih edin.</li>
        <li>Kuraklığa dayanıklı bitkiler kullanarak su ihtiyacını azaltın.</li>
      </ul>

      <h3>🏢 Kurumsal ve Toplumsal Düzeyde Su Yönetimi</h3>
      <p>
        Belediyeler, kamu kurumları ve özel sektör; sürdürülebilir su yönetimi politikaları geliştirmeli ve halkı bilinçlendirmelidir. Eğitim kurumlarında suyun önemi anlatılmalı, işletmelerde gri su geri kazanım sistemleri kurulmalı, sanayide ise atık su arıtma ve yeniden kullanım sistemleri teşvik edilmelidir.
      </p>

      <h3>📣 Sonuç ve Çağrı</h3>
      <p>
        Su tasarrufu, yalnızca bireysel bir tercih değil; gezegenimizin geleceğini doğrudan etkileyen bir zorunluluktur. Bugün attığımız her küçük adım, yarının dünyası için büyük bir fark yaratabilir. Unutmayalım: “Suyunu koru, yaşamı koru.” Her damla su, hayatın devamlılığı için atılan bir yatırımdır.
      </p>
    </div>
  );
}
