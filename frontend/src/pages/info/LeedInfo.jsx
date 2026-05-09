import React from "react";
import { useNavigate } from "react-router-dom";

export default function LeedInfo() {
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

      <h1>LEED Sertifikası Nedir?</h1>
      <p>
        LEED (Leadership in Energy and Environmental Design), sürdürülebilir ve çevre dostu binaları
        teşvik eden, dünya çapında bilinen bir yeşil bina değerlendirme ve sertifikasyon sistemidir.
        Amerikan Yeşil Bina Konseyi (USGBC) tarafından geliştirilmiştir ve yapıların çevresel etkisini
        azaltmayı, kaynak verimliliğini artırmayı ve daha sağlıklı yaşam alanları oluşturmayı amaçlar.
      </p>

      <div className="highlight-box">
        <p>
          Bu sayfada yer alan hesaplama aracı, LEED v4.1 BD+C kriterlerinden yararlanılarak
          hazırlanmış sadeleştirilmiş bir <strong>ön değerlendirme ve yol gösterme</strong> modelidir.
          Resmi LEED sertifikasyonu yerine geçmez; yalnızca kullanıcıya genel bir fikir vermek,
          güçlü ve geliştirilebilir yönleri göstermek amacıyla sunulmaktadır.
        </p>
      </div>

      <h3>LEED Sertifikasının Temel Amacı</h3>
      <ul>
        <li>Enerji ve su kullanımını daha verimli hale getirmek</li>
        <li>Karbon salımı ve çevresel etkiyi azaltmak</li>
        <li>İç mekân konforunu ve hava kalitesini iyileştirmek</li>
        <li>Yapım ve işletme süreçlerinde sürdürülebilir kararları teşvik etmek</li>
        <li>Kaynak kullanımında daha bilinçli ve ölçülebilir bir yaklaşım sağlamak</li>
      </ul>

      <h3>LEED Değerlendirme Kategorileri</h3>
      <p>
        LEED v4.1 BD+C değerlendirme yaklaşımında projeler farklı başlıklar altında ele alınır:
      </p>
      <ul>
        <li><strong>Bütünleşik Tasarım Süreci:</strong> Tasarımın erken aşamalarında sistemlerin birlikte değerlendirilmesi</li>
        <li><strong>Lokasyon ve Ulaşım:</strong> Toplu taşıma erişimi, bisiklet altyapısı, otopark ve düşük emisyonlu araçlar</li>
        <li><strong>Sürdürülebilir Araziler:</strong> Saha analizi, yağmur suyu yönetimi, açık alan ve ısı adası etkisi</li>
        <li><strong>Su Verimliliği:</strong> İç ve dış mekânda su kullanımının azaltılması ve izlenmesi</li>
        <li><strong>Enerji ve Atmosfer:</strong> Enerji performansı iyileştirmesi, yenilenebilir enerji ve sistem doğrulama</li>
        <li><strong>Malzeme ve Kaynaklar:</strong> Geri dönüştürülmüş, belgeli veya sorumlu kaynaklı malzeme kullanımı</li>
        <li><strong>İç Mekân Çevresel Kalitesi:</strong> Gün ışığı, düşük emisyonlu malzemeler ve ısıl konfor</li>
        <li><strong>Yenilik:</strong> Standart uygulamaların ötesine geçen sürdürülebilirlik çözümleri</li>
        <li><strong>Bölgesel Öncelik:</strong> Yerel çevresel sorunlara cevap veren proje kararları</li>
      </ul>

      <h3>LEED Sertifika Seviyeleri</h3>
      <p>Toplam puana göre sertifika seviyesi genel olarak şu şekilde ifade edilir:</p>
      <ul>
        <li><strong>Certified:</strong> 40–49 puan</li>
        <li><strong>Silver:</strong> 50–59 puan</li>
        <li><strong>Gold:</strong> 60–79 puan</li>
        <li><strong>Platinum:</strong> 80+ puan</li>
      </ul>

      <h3>Bu Sayfadaki Hesaplama Nasıl Çalışır?</h3>
      <p>
        Bu platformdaki hesaplama, LEED’in resmi teknik sertifikasyon sürecini birebir kopyalamaz.
        Bunun yerine LEED v4.1 BD+C’de yer alan temel kategori ve kredi mantıklarını referans alarak,
        kullanıcıdan alınabilen verilerle sadeleştirilmiş bir puanlama yapar.
      </p>
      <p>
        Böylece kullanıcı, projesinin LEED yaklaşımına göre hangi alanlarda güçlü olduğunu,
        hangi alanlarda geliştirme gerektirdiğini ve yaklaşık olarak hangi seviyeye yakın
        durduğunu görebilir.
      </p>

      <h3>Neden Faydalıdır?</h3>
      <p>
        Bu tür bir ön değerlendirme aracı; proje geliştirme, fikir oluşturma, tasarım yönlendirme
        ve sürdürülebilirlik farkındalığını artırma açısından oldukça faydalıdır. 
        Resmi sertifikasyon sürecine girmeden önce, hangi alanlarda daha fazla çaba harcanması gerektiği konusunda kullanıcıya ortalama, genel bir geri bildirim sağlar.
      </p>
      <p>
          Ancak unutulmamalıdır ki, Bu sistem, LEED v4.1 BD+C kriterlerini referans alan yaklaşık bir ön değerlendirme aracıdır ve resmi sertifikasyon yerine geçmez.
          Yalnızca LEED v4.1 BD+C kapsamında yer alan temel kategori ve kredi mantıkları
          referans alınarak hazırlanmış sadeleştirilmiş bir ön değerlendirme modelidir. 
          Kullanıcılara projelerinin güçlü ve geliştirilebilir yönleri hakkında genel bir fikir sunmayı amaçlar.
      </p>

      <button className="cta-button" onClick={() => navigate("/leed")}>
        LEED Ön Değerlendirmeye Başla
      </button>
    </div>
  );
}