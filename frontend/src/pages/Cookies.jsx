import React from "react";

const Cookies = () => {
  return (
    <div className="cookies-wrapper">
      <style>{`
        .cookies-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          background-color: #ffffff;
          color: #1e293b;
          line-height: 1.8;
        }

        .cookies-wrapper h1 {
          font-size: 2.8rem;
          color: #059669;
          margin-bottom: 24px;
        }

        .cookies-wrapper h3 {
          font-size: 1.5rem;
          color: #065f46;
          margin-top: 32px;
          margin-bottom: 12px;
        }

        .cookies-wrapper p, .cookies-wrapper li {
          font-size: 1.05rem;
          margin-bottom: 20px;
        }

        .tip {
          background-color: #ecfdf5;
          padding: 10px 14px;
          border-left: 4px solid #10b981;
          margin: 20px 0;
          font-style: italic;
        }

        ul {
          padding-left: 20px;
        }

        ul li::marker {
          color: #10b981;
        }
      `}</style>

      <h1>Çerez Politikası</h1>
      <p>
        Bu Çerez Politikası, GreenMeter platformu tarafından cihazınıza yerleştirilen çerezlerin,
        hangi amaçlarla kullanıldığını ve bu çerezlerin nasıl yönetilebileceğini açıklamak amacıyla hazırlanmıştır.
        GreenMeter üzerinde, zorunlu çerezler başta olmak üzere kullanıcı onayına bağlı analitik ve yerel depolama tabanlı çerezler kullanılmaktadır.
      </p>

      <h3>1. Çerez Nedir?</h3>
      <p>
        Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınız aracılığıyla cihazınıza kaydedilen küçük metin dosyalarıdır.
        Bu dosyalar, kullanıcı tercihlerini hatırlamak, oturum yönetimi sağlamak, analiz yapmak ve site işlevselliğini artırmak gibi amaçlarla kullanılır.
      </p>

      <h3>2. Neden Çerez Kullanıyoruz?</h3>
      <p>
        GreenMeter platformu, kullanıcıların deneyimini daha güvenli, hızlı ve kişisel hale getirmek amacıyla çerez teknolojisinden faydalanır.
        Kullanım amaçlarımız şunlardır:
      </p>
      <ul>
        <li>Kullanıcının oturum bilgilerinin korunması ve güvenliğinin sağlanması</li>
        <li>Form girişlerinin hatırlanması ve test geçmişinin geri çağrılması</li>
        <li>Site performansının ve hızının artırılması</li>
        <li>Kullanıcı davranışlarına dayalı sürdürülebilirlik analizi yapılması</li>
      </ul>

      <h3>3. Kullandığımız Çerez Türleri</h3>

      <h4><strong>✅ Zorunlu Çerezler</strong></h4>
      <p>
        Bu çerezler, sistemin temel fonksiyonlarını çalıştırmak için gereklidir (örneğin: oturum yönetimi, giriş durumu, gizlilik tercihlerinin hatırlanması).
        Bu çerezler olmadan platform sağlıklı çalışamaz.
      </p>

      <h4><strong>✅ Analitik Çerezler</strong></h4>
      <p>
        Bu çerezler, kullanıcıların site üzerinde hangi modülleri kullandığını, kaç test yaptığını ve hangi alanlarda daha fazla vakit geçirdiğini analiz etmek için kullanılır.
        GreenMeter ekibi, bu verilerle kullanıcı deneyimini sürekli geliştirmeyi hedeflemektedir.
      </p>

      <h4><strong>✅ Yerel Depolama (localStorage)</strong></h4>
      <p>
        GreenMeter, kullanıcının oturum durumunu ve test adımlarını geçici olarak tarayıcınızın localStorage alanında saklayabilir.
        Bu bilgiler yalnızca tarayıcı içinde tutulur ve başka sistemlere aktarılmaz.
      </p>

      <div className="tip">
        GreenMeter, reklam veya pazarlama amacıyla üçüncü taraf çerezleri kullanmaz.
        Tüm çerezler yalnızca kullanıcı deneyimi ve sistem güvenliği için kullanılmaktadır.
      </div>

      <h3>4. Çerez Tercihlerinizi Nasıl Yönetebilirsiniz?</h3>
      <p>
        Tarayıcınızın ayarları üzerinden çerezleri tamamen engelleyebilir veya sadece belirli çerez türlerine izin verebilirsiniz.
        Ancak zorunlu çerezlerin engellenmesi halinde platformun bazı özellikleri çalışmayabilir.
      </p>

      <ul>
        <li><strong>Google Chrome:</strong> chrome://settings/cookies</li>
        <li><strong>Mozilla Firefox:</strong> about:preferences#privacy</li>
        <li><strong>Safari:</strong> Tercihler → Gizlilik</li>
        <li><strong>Microsoft Edge:</strong> edge://settings/privacy</li>
        <li><strong>Opera:</strong> opera://settings/privacy</li>
      </ul>

      <h3>5. Güncellemeler</h3>
      <p>
        GreenMeter, bu çerez politikasında zaman zaman güncellemeler yapabilir. Yapılan değişiklikler, web sitesinde yayımlandığı anda yürürlüğe girer.
        En son güncelleme tarihi: <strong>6 Ağustos 2025</strong>
      </p>
    </div>
  );
};

export default Cookies;
