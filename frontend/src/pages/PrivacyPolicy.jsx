import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="policy-wrapper">
      <style>{`
        .policy-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          background-color: #ffffff;
          color: #1f2937;
          line-height: 1.8;
        }

        .policy-wrapper h1 {
          font-size: 2.8rem;
          color: #059669;
          margin-bottom: 24px;
        }

        .policy-wrapper h3 {
          font-size: 1.5rem;
          color: #065f46;
          margin-top: 32px;
          margin-bottom: 12px;
        }

        .policy-wrapper p, .policy-wrapper li {
          font-size: 1.05rem;
          margin-bottom: 20px;
        }

        .highlight {
          background-color: #ecfdf5;
          padding: 10px 16px;
          border-left: 4px solid #10b981;
          margin: 24px 0;
          font-style: italic;
        }

        ul {
          padding-left: 20px;
        }

        ul li::marker {
          color: #10b981;
        }
      `}</style>

      <h1>Gizlilik Politikası</h1>
      <p>
        GreenMeter platformunu kullanarak kişisel verilerinizin işlenmesini kabul etmiş sayılırsınız. Bu gizlilik politikası, GreenMeter tarafından sunulan test hizmetleri ve kullanıcı arayüzü kapsamında toplanan bilgilerin nasıl kullanıldığını açıklar.
      </p>

      <h3>1. Veri Sorumlusu</h3>
      <p>
        GreenMeter platformu, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında veri sorumlusu sıfatıyla hareket eder. 
        Bu politika ile hangi kişisel verilerinizin ne amaçlarla işlendiği, kimlerle paylaşıldığı ve haklarınız konusunda sizi bilgilendiriyoruz.
      </p>

      <h3>2. Toplanan Veriler</h3>
      <p>
        GreenMeter platformunu kullanırken aşağıdaki veriler toplanabilir:
      </p>
      <ul>
        <li>Ad, soyad, e-posta, kullanıcı tipi (bireysel, kurumsal, üniversite)</li>
        <li>Hesap oluşturma tarihi ve test geçmişi</li>
        <li>Karbon Ayak İzi, GreenMetric, LEED ve Sürdürülebilirlik test verileri</li>
        <li>Test sonuçları ve kullanıcı geri bildirimleri</li>
        <li>Giriş zamanları ve test sıklığı gibi istatistiksel kullanım verileri</li>
      </ul>

      <h3>3. Kullanılan Teknolojiler ve Çerezler</h3>
      <p>
        GreenMeter sistemi modern web teknolojileriyle geliştirilmiştir:
      </p>
      <ul>
        <li><strong>React:</strong> Kullanıcı arayüzü yapısı.</li>
        <li><strong>Spring Boot:</strong> Verilerin işlendiği ve API’lerin sunulduğu backend teknolojisi.</li>
        <li><strong>JWT:</strong> Kullanıcı doğrulama ve oturum güvenliği için kullanılır.</li>
      </ul>
      <p>
        Ayrıca site, temel kullanıcı deneyimi için çerez (cookie) teknolojisinden faydalanabilir. Bu çerezler yalnızca oturum yönetimi veya form bilgisi saklama gibi geçici işlemler için kullanılır.
      </p>
      <div className="highlight">
        GreenMeter, reklam veya kullanıcı davranış takibi amacıyla üçüncü taraf çerezler kullanmaz.
      </div>

      <h3>4. Verilerin İşlenme Amaçları</h3>
      <p>
        Kişisel verileriniz aşağıdaki amaçlarla işlenir:
      </p>
      <ul>
        <li>Kayıtlı testlerin saklanması ve kullanıcıya özel sonuçlar sunmak</li>
        <li>Test geçmişinin raporlanması ve geri çağrılması</li>
        <li>Kullanıcı deneyiminin iyileştirilmesi</li>
        <li>Sistemin güvenli ve hatasız çalışmasını sağlamak</li>
        <li>Yasal yükümlülüklerin yerine getirilmesi</li>
      </ul>

      <h3>5. Verilerin Paylaşılması</h3>
      <p>
        GreenMeter, verilerinizi hiçbir şekilde üçüncü taraflarla pazarlama amacıyla paylaşmaz.
        Ancak hizmetin sürdürülebilirliği ve yasal zorunluluklar doğrultusunda şu taraflarla sınırlı paylaşım yapılabilir:
      </p>
      <ul>
        <li>Sunucu hizmeti sağlayan altyapı firmaları (örneğin hosting şirketi)</li>
        <li>Yasal talepler doğrultusunda resmi makamlar</li>
      </ul>

      <h3>6. KVKK Kapsamındaki Haklarınız</h3>
      <p>6698 sayılı KVKK uyarınca aşağıdaki haklara sahipsiniz:</p>
      <ul>
        <li>Verinizin işlenip işlenmediğini öğrenme</li>
        <li>İşlenmişse bilgi talep etme</li>
        <li>Amacına uygun kullanılıp kullanılmadığını sorgulama</li>
        <li>Eksik veya yanlışsa düzeltilmesini isteme</li>
        <li>Silinmesini veya yok edilmesini talep etme</li>
        <li>Yurt içinde veya yurt dışında aktarılan kişileri öğrenme</li>
        <li>Otomatik sistemlerce analiz sonucu aleyhinize durum oluşmasına itiraz etme</li>
        <li>Zarar gördüyseniz tazminat talep etme</li>
      </ul>

      <h3>7. İletişim</h3>
      <p>
        Bu gizlilik politikasıyla ilgili her türlü soru, öneri veya talepleriniz için bizimle <strong>info@greenmeter.com</strong> adresi üzerinden iletişime geçebilirsiniz.
      </p>

      <h3>8. Yürürlük ve Değişiklikler</h3>
      <p>
        Bu gizlilik politikası 6 Ağustos 2025 tarihinde yürürlüğe girmiştir. GreenMeter, bu metni gerektiğinde güncelleme hakkını saklı tutar.
        Güncel sürüm web sitesinde yayımlandığı anda geçerli olur.
      </p>
    </div>
  );
};

export default PrivacyPolicy;
