const WR_QUESTIONS = [
  {
    id: "4.1",
    title: "Su tasarrufu programı (WR.1)",
    description: "Üniversitenizdeki su tasarrufu uygulama düzeyini belirtiniz.",
    type: "select",
    options: [
      "Hiçbiri", "Program hazırlık aşamasında", "%1 - 25", "%25 - 50", "> %50"
    ],
    key: "waterConservationProgramScore"
  },
  {
    id: "4.2",
    title: "Su geri dönüşüm programı (WR.2)",
    description: "Üniversitenizdeki su geri dönüşüm oranını belirtiniz.",
    type: "select",
    options: [
      "Hiçbiri", "Program hazırlık aşamasında", "%1 - 25", "%25 - 50", "> %50"
    ],
    key: "waterRecyclingProgramScore"
  },
  {
    id: "4.3",
    title: "Su tasarruflu cihaz kullanımı (WR.3)",
    description: "Kurulu su tasarruflu cihazların oranını belirtiniz.",
    type: "select",
    options: [
      "< %20", "%20 - 40", "> %40 - 60", "> %60 - 80", "> %80"
    ],
    key: "waterEfficientDeviceUsageScore"
  },
  {
    id: "4.4",
    title: "Arıtılmış su tüketimi (WR.4)",
    description: "Tüketilen arıtılmış suyun oranını belirtiniz.",
    type: "select",
    options: [
      "Hiçbiri", "%1 - 25", "%25 - 50", "%50 - 75", "> %75"
    ],
    key: "treatedWaterUsageScore"
  },
  {
    id: "4.5",
    title: "Su kirliliği kontrol programı (WR.5)",
    description: "Kampüste uygulanan su kirliliği kontrol düzeyini belirtiniz.",
    type: "select",
    options: [
      "Tasarım aşamasında", "Yapım aşamasında", "Erken uygulama", "Uygulama + ara sıra izleme", "Tam uygulama + düzenli izleme"
    ],
    key: "waterPollutionControlScore"
  },
  {
    id: "4.6",
    title: "Su yönetiminde BİT kullanımı (WR.6)",
    description: "Su yönetiminde Bilgi ve İletişim Teknolojileri kullanım düzeyini belirtiniz.",
    type: "select",
    options: [
      "Yok", "Planlama aşamasında", "Uygulandı", "Uygulandı + Değerlendirildi", "Uygulandı + Değerlendirildi + Revize ediliyor"
    ],
    key: "waterManagementICTLevel"
  }
];

export default WR_QUESTIONS;
