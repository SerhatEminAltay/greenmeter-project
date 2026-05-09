import React from "react";

const Terms = () => {
  return (
    <div className="terms-wrapper">
      <style>{`
        .terms-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          color: #1e293b;
          background-color: #ffffff;
          line-height: 1.8;
        }

        .terms-wrapper h1 {
          font-size: 2.8rem;
          color: #059669;
          margin-bottom: 24px;
        }

        .terms-wrapper h3 {
          font-size: 1.5rem;
          color: #065f46;
          margin-top: 32px;
          margin-bottom: 12px;
        }

        .terms-wrapper p {
          font-size: 1.05rem;
          margin-bottom: 20px;
        }

        .notice {
          background-color: #ecfdf5;
          padding: 10px 14px;
          border-left: 4px solid #10b981;
          margin: 20px 0;
          font-weight: bold;
        }
      `}</style>

      <h1>Kullanım Şartları</h1>
      <p>
        Bu Kullanım Şartları, GreenMeter platformunu (bundan böyle "platform") kullanırken uymanız gereken temel kuralları içerir. 
        Platforma erişerek veya hesap oluşturarak bu koşulları kabul etmiş sayılırsınız.
      </p>

      <h3>1. Kapsam ve Değişiklik Hakkı</h3>
      <p>
        GreenMeter, sürdürülebilirlik analizleri, karbon ayak izi hesaplama, GreenMetric ve LEED değerlendirmeleri gibi modüller sunar.
        Bu koşullar; kullanıcı hakları, içerik kullanımı ve sistem davranışlarını kapsar. 
        GreenMeter, bu koşullarda değişiklik yapma hakkını saklı tutar. Güncellemeler, web sitesinde yayımlandığı andan itibaren geçerli olur.
      </p>

      <h3>2. Hizmet İçeriği</h3>
      <p>
        Platform, çevresel verilerin girildiği ve bu veriler doğrultusunda analizler sunan bir bilgilendirme aracıdır. 
        Verilen hizmetler, kullanıcının girdiği verilere bağlı olarak hesaplama, raporlama ve görselleştirme sağlar.
        Tüm hizmetler, herhangi bir yasal taahhüt olmaksızın bilgilendirme amacı taşır.
      </p>

      <h3>3. Hesap Güvenliği</h3>
      <p>
        Kullanıcılar, oluşturdukları hesap bilgilerinin gizliliğinden kendileri sorumludur. 
        Hesap bilgilerini üçüncü şahıslarla paylaşmak, başkasına ait hesaplara erişmeye çalışmak veya sisteme zarar verecek eylemlerde bulunmak yasaktır.
      </p>

      <h3>4. Kullanıcı Sorumlulukları</h3>
      <ul>
        <li>Verilerinizi doğru ve güncel şekilde girmekle yükümlüsünüz.</li>
        <li>Hizmetleri yalnızca kişisel veya kurumsal analiz amaçlı kullanabilirsiniz.</li>
        <li>Platforma zararlı yazılım, spam, otomatik bot veya izinsiz erişim araçları yüklemek yasaktır.</li>
        <li>Diğer kullanıcıların hesap ve verilerine müdahale etmek kesinlikle yasaktır.</li>
      </ul>

      <h3>5. Fikri Mülkiyet Hakları</h3>
      <p>
        Platformda sunulan tüm yazılım, tasarım, veri yapıları, grafikler ve içerikler GreenMeter’a aittir.
        Bu içerikler, Fikir ve Sanat Eserleri Kanunu kapsamında korunur. İzin alınmaksızın kopyalanması, paylaşılması veya yeniden dağıtılması yasaktır.
      </p>

      <h3>6. Gizlilik Politikası Bağlantısı</h3>
      <p>
        Platformu kullanarak <strong>Gizlilik Politikası</strong>'nı da kabul etmiş sayılırsınız.
        Kişisel verilerin nasıl işlendiğine dair detaylı bilgi için lütfen Gizlilik Politikası sayfasını inceleyiniz.
      </p>

      <div className="notice">
        Platform yalnızca yasal, etik ve sürdürülebilirlik odaklı amaçlarla kullanılabilir. Her kullanıcı bu şartlara uymayı kabul eder.
      </div>

      <h3>7. Sorumluluk Sınırları</h3>
      <p>
        GreenMeter, kullanıcıların sisteme girdiği verilerden doğabilecek doğrudan veya dolaylı zararlardan sorumlu değildir.
        Platform “olduğu gibi” sunulmakta olup, kesintisiz veya hatasız hizmet garantisi verilmez.
      </p>

      <h3>8. Uyuşmazlık Çözümü</h3>
      <p>
        Platformun kullanımından doğabilecek uyuşmazlıklar Türkiye Cumhuriyeti kanunlarına tabi olacak; 
        İstanbul Merkez Mahkemeleri ve İcra Daireleri yetkili olacaktır.
      </p>

      <h3>9. Yürürlük ve Kabul</h3>
      <p>
        Bu koşullar 6 Ağustos 2025 tarihinde yürürlüğe girmiştir. Platformu kullanmaya devam etmeniz, bu şartları kabul ettiğiniz anlamına gelir.
        Şartlardaki herhangi bir maddenin geçersiz sayılması, diğer hükümleri geçersiz kılmaz.
      </p>
    </div>
  );
};

export default Terms;
