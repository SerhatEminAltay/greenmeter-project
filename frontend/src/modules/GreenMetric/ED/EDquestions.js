const ED_QUESTIONS = [
  {
    id: "6.1",
    title: "Sunulan sürdürülebilirlik ile ilgili ders/konu sayısı",
    description: "Üniversitenizde verilen sürdürülebilirlik temalı ders/konu sayısını giriniz.",
    type: "number",
    key: "sustainabilityCourseCount"
  },
  {
    id: "6.2",
    title: "Sunulan toplam ders/konu sayısı",
    description: "Toplam tüm ders/konu sayısını giriniz.",
    type: "number",
    key: "totalCourseCount"
  },
  {
    id: "6.3",
    title: "Sürdürülebilirlik ders oranı (ED.1)",
    description: "6.1 ve 6.2 verilerine göre sistem tarafından otomatik hesaplanacaktır.",
    type: "calculated",
    key: "courseRatioScore"
  },
  {
    id: "6.4",
    title: "Sürdürülebilirlik araştırma fonu",
    description: "Son 3 yıldaki yıllık ortalama sürdürülebilirlik araştırma fonunu giriniz.",
    type: "number",
    key: "sustainabilityResearchFund"
  },
  {
    id: "6.5",
    title: "Toplam araştırma fonu",
    description: "Son 3 yıldaki yıllık ortalama toplam araştırma fonunu giriniz.",
    type: "number",
    key: "totalResearchFund"
  },
  {
    id: "6.6",
    title: "Sürdürülebilirlik araştırma fonu oranı (ED.2)",
    description: "6.4 ve 6.5 verilerine göre sistem tarafından otomatik hesaplanacaktır.",
    type: "calculated",
    key: "researchFundRatioScore"
  },
  {
    id: "6.7",
    title: "Sürdürülebilirlik yayını skoru (ED.3)",
    description: "Son 3 yıldaki ortalama sürdürülebilirlik temalı yayın sayısına göre seçim yapınız.",
    type: "select",
    options: ["0", "1–20", "21–83", "84–300", ">300"],
    key: "sustainabilityPublicationScore"
  },
  {
    id: "6.8",
    title: "Sürdürülebilirlik etkinlik skoru (ED.4)",
    description: "Son 3 yılda düzenlenen çevre/sürdürülebilirlik etkinliklerinin sayısına göre seçim yapınız.",
    type: "select",
    options: ["0", "1–5", "6–20", "21–50", ">50"],
    key: "sustainabilityActivityScore"
  },
  {
    id: "6.9",
    title: "Öğrenci organizasyonu etkinlik skoru (ED.5)",
    description: "Sürdürülebilirlikle ilgili öğrenci organizasyonlarının etkinlik sayısına göre seçim yapınız.",
    type: "select",
    options: ["0", "1–5", "6–10", "11–20", ">20"],
    key: "studentActivityScore"
  },
  {
    id: "6.10",
    title: "Sürdürülebilirlik web sitesi skoru (ED.6)",
    description: "Sürdürülebilirlik temalı web sitesi erişilebilirlik düzeyine göre seçim yapınız.",
    type: "select",
    options: ["Yok", "Yapım aşamasında", "Kullanılabilir, Erişilebilir", "Kullanılabilir, Erişilebilir ve Ara sıra güncelleniyor", "Kullanılabilir, Erişilebilir ve Düzenli güncelleniyor"],
    key: "sustainabilityWebsiteScore"
  },
  {
    id: "6.11",
    title: "Sürdürülebilirlik web sitesi URL",
    description: "Varsa sürdürülebilirlik web sitesi adresini giriniz.",
    type: "text",
    key: "sustainabilityWebsiteUrl"
  },
  {
    id: "6.12",
    title: "Sürdürülebilirlik raporu skoru (ED.7)",
    description: "Sürdürülebilirlik raporu oluşturun. Sürdürülebilirlik raporunun erişilebilirlik düzeyine göre seçim yapınız.",
    type: "select",
    options: ["Yok", "Hazırlanıyor", "Mevcut ama gizli", "Erişilebilir, Ara sıra yayınlanıyor", "Erişilebilir, Yıllık yayınlanıyor"],
    key: "sustainabilityReportScore"
  },
  {
    id: "6.13",
    title: "Sürdürülebilirlik raporu URL",
    description: "Varsa sürdürülebilirlik raporu bağlantısını giriniz.",
    type: "text",
    key: "sustainabilityReportUrl"
  },
  {
    id: "6.14",
    title: "Kültürel etkinlik skoru (ED.8)",
    description: "Kampüste yıllık olarak düzenlenen kültürel etkinlik sayısına göre seçim yapınız.",
    type: "select",
    options: ["Yok", "1–3", "4–6", "7–10", ">10"],
    key: "culturalEventScore"
  },
  {
    id: "6.15",
    title: "Uluslararası sürdürülebilirlik programları skoru (ED.9)",
    description: "Yıllık olarak Uluslararası işbirliği içeren program sayısına göre seçim yapınız.",
    type: "select",
    options: ["Yok", "1–3", "4–6", "7–10", ">10"],
    key: "internationalProgramScore"
  },
  {
    id: "6.16",
    title: "Toplumsal hizmet skoru (ED.10)",
    description: "Yıllık olarak Öğrencilerin dahil olduğu sürdürülebilirlik temalı toplumsal hizmetlerin sayısına göre seçim yapınız.",
    type: "select",
    options: ["Yok", "1–3", "4–6", "7–10", ">10"],
    key: "communityServiceScore"
  },
  {
    id: "6.17",
    title: "Sürdürülebilirlik girişimi skoru (ED.11)",
    description: "Üniversite tarafından başlatılan sürdürülebilirlik girişimi sayısına göre seçim yapınız.",
    type: "select",
    options: ["Yok", "1–5", "6–10", "11–15", ">15"],
    key: "initiativeScore"
  },
  {
    id: "6.18",
    title: "Yeşil iş sahibi mezun sayısı",
    description: "Son 3 yılda yeşil iş sahibi mezunların toplam sayısını giriniz.",
    type: "number",
    key: "greenJobGraduateCount"
  },
  {
    id: "6.19",
    title: "Koordinasyon ofisi skoru",
    description: "Sürdürülebilirlik koordinasyon birimi/komisyonuna göre seçim yapınız.",
    type: "select",
    options: ["Geçici olarak oluşturulmuş birimler ya da görev gücü", 
        "Şu anda geliştirilme aşamasındaki birimler veya ofisler", 
        "Üniversite liderinin kararına dayalı erken aşamada kuruluşta olan birimler", 
        "Üniversite başkanlığının kararıyla faaliyete geçen birimler veya ofisler", 
        "Üniversite lideri kararıyla kurulup, sürdürülebilirlik uygulamalarını öncülük eden birimler veya ofisler"],
    key: "coordinationOfficeScore"
  },
  {
    id: "6.20",
    title: "BİT yönetim seviyesi",
    description: "Bilgi ve iletişim teknolojilerinin sürdürülebilirlik yönetimi için kullanım düzeyine göre seçim yapınız.",
    type: "select",
    options: ["Yok", "Planlama aşamasında", "Uygulandı", "Uygulandı ve değerlendirildi", "Revize edildi"],
    key: "ictGovernanceLevel"
  }
];

export default ED_QUESTIONS;
