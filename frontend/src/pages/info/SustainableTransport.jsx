import React from "react";

export default function SustainableTransport() {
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

      <h1>Sürdürülebilir Ulaşım: Geleceğe Temiz Bir Yolculuk</h1>

      <p>
        Sürdürülebilir ulaşım, insanların günlük hareketliliğini çevreye en az zarar verecek biçimde planlamayı ve gerçekleştirmeyi hedefleyen ulaşım anlayışıdır.
        Karbon salımını azaltan, enerji verimliliğini önceleyen ve bireysel araç bağımlılığını düşüren bu yaklaşım, hem çevresel hem de toplumsal fayda üretir.
        Günümüzde ulaşım kaynaklı sera gazı salımları, iklim değişikliğine sebep olan temel faktörlerden biri haline gelmiştir.
      </p>

      <h3>🚗 Ulaşımın Çevresel Etkisi</h3>
      <p>
        Dünya genelinde ulaştırma sektörü, toplam karbon emisyonlarının yaklaşık %25'inden sorumludur.
        Özellikle içten yanmalı motorlu araçlar, fosil yakıtların yakılmasıyla ciddi miktarda CO₂ ve diğer zararlı gazlar açığa çıkarır.
        Ayrıca ulaşım altyapısının genişlemesi, doğal yaşam alanlarının tahribatına ve gürültü kirliliğine de neden olur.
      </p>

      <h3>🚲 Sürdürülebilir Ulaşım Türleri</h3>
      <ul>
        <li><strong>Toplu Taşıma Sistemleri:</strong> Otobüs, metro, tramvay gibi araçlar çok sayıda insanı taşıyarak kişi başına düşen karbon salımını azaltır.</li>
        <li><strong>Yaya Ulaşımı:</strong> Kısa mesafelerde yürümek hem sağlıklı hem çevre dostudur. Şehir içi düzenlemelerle teşvik edilmelidir.</li>
        <li><strong>Bisiklet Kullanımı:</strong> Bisiklet hem bireysel karbon ayak izini sıfıra indirir hem de trafikte yer işgal etmez.</li>
        <li><strong>Elektrikli ve Hibrit Araçlar:</strong> Geleneksel araçlara göre çok daha düşük emisyonla çalışırlar. Yenilenebilir enerji ile şarj edildiğinde etkisi daha da azalır.</li>
        <li><strong>Araç Paylaşımı (Carpooling):</strong> Aynı rotaya giden insanların bir aracı paylaşması yakıt tüketimini azaltır.</li>
      </ul>

      <h3>🏙️ Şehir Planlamasında Ulaşım</h3>
      <p>
        Şehirlerin sürdürülebilir ulaşım sistemleriyle entegre edilmesi, çevreye duyarlı yaşam alanları yaratır.
        Yaya yolları, bisiklet yolları, entegre ulaşım durakları ve akıllı ulaşım sistemleri, ulaşımı erişilebilir ve çevre dostu hale getirir.
        Ayrıca şehir merkezine özel araç girişlerinin sınırlandırılması, kirliliği azaltmada etkili bir yöntemdir.
      </p>

      <h3>🌍 Sürdürülebilir Ulaşımın Faydaları</h3>
      <ul>
        <li><strong>Karbon Emisyonlarını Azaltır:</strong> Temiz ulaşım yöntemleri ile iklim değişikliğiyle mücadele edilir.</li>
        <li><strong>Hava Kalitesini Artırır:</strong> Araç egzozlarından kaynaklanan zararlı gazlar azalır.</li>
        <li><strong>Fiziksel Sağlığı Destekler:</strong> Yürüyüş ve bisiklet, kalp sağlığı ve genel yaşam kalitesi için faydalıdır.</li>
        <li><strong>Trafik Sorunlarını Hafifletir:</strong> Araç yoğunluğu azaldıkça trafik sıkışıklığı düşer.</li>
        <li><strong>Ekonomik Tasarruf Sağlar:</strong> Yakıt giderleri ve araç bakım masrafları azalır.</li>
      </ul>

      <h3>📌 Birey Olarak Neler Yapabilirsiniz?</h3>
      <ul>
        <li>Kısa mesafelerde arabanız yerine yürümeyi veya bisiklet kullanmayı tercih edin.</li>
        <li>Toplu taşıma kullanmayı bir alışkanlık haline getirin.</li>
        <li>İş arkadaşlarınızla veya komşularınızla araç paylaşımı yapın.</li>
        <li>Elektrikli scooter veya bisiklet uygulamalarından faydalanın.</li>
        <li>Gereksiz araç kullanımından kaçının. "Az ama öz yolculuk" anlayışını benimseyin.</li>
      </ul>

      <h3>📣 Geleceği Ulaşılabilir Kılmak Bizim Elimizde</h3>
      <p>
        Sürdürülebilir ulaşım, sadece araç tercihinden ibaret değildir; aynı zamanda yaşam tarzı değişikliğidir.
        Daha yaşanabilir şehirler, daha temiz bir çevre ve daha sağlıklı toplumlar için ulaşım alışkanlıklarımızı değiştirmeliyiz.
        Bugün alacağınız küçük bir karar, gelecekte büyük etkiler yaratabilir.
      </p>

      <p>
        <em>“Dünyayı değiştirmek için arabadan inmeye hazır mısınız?”</em>
      </p>
    </div>
  );
}
