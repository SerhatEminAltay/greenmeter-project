const TR_QUESTIONS = [
  {
    id: "5.1",
    title: "Üniversiteye ait araç sayısı",
    description: "Lütfen çalıştırılan araba sayısını belirtin. Yerleşkede üniversite tarafından sahip olunan ve yönetilen (üçüncü taraflara yaptırılanlar dahil). Lütfen sadece emisyonlu arabaları dikkate alın (içten yanmalı motorlu arabalar).",
    type: "number",
    key: "universityVehicleCount"
  },
  {
    id: "5.2",
    title: "Üniversiteye günlük giren araç sayısı",
    description: "Dönem ve tatil dönemlerini dikkate alarak, dengeli bir örneğe göre üniversitenize günlük giren ortalama emisyonlu araç sayısı.",
    type: "number",
    key: "dailyIncomingVehicleCount"
  },
  {
    id: "5.3",
    title: "Günlük gelen motosiklet sayısı",
    description: "Dönemleri ve tatil dönemlerini dikkate alarak dengeli bir örneğe göre üniversitenize günlük giren ortalama emisyonlu motosiklet sayısı.",
    type: "number",
    key: "dailyIncomingMotorbikeCount"
  },
  {
    id: "5.4",
    title: "Toplam araç sayısının kampüs nüfusuna oranı (TR.1)",
    description: "1,2 ve 3. sorulardaki ve SI 15, 17. sorularındaki girişlere göre sistem tarafından otomatik hesaplanacaktır.",
    type: "calculated",
    key: "totalVehiclePerCapitaScore"
  },
  {
    id: "5.5",
    title: "Servis hizmet seviyesi (TR.2)",
    description: "Kampüs içi ulaşım için servislerin uygulanma düzeyi. Kanıt gereklidir.",
    type: "select",
    options: ["Mümkün ancak üniversite tarafından sağlanmıyor", "Düzenli ama ücretli", "Sağlanır ve Üniversite maaliyet katkı sağlar", "Düzenli ve ücretsiz", "Sıfır emisyonlu servis veya shuttle kullanımı geçerli değil"],
    key: "shuttleServiceLevelScore"
  },
  {
    id: "5.6",
    title: "Servis sayısı",
    description: "Kampüste hizmet veren toplam servis sayısını belirtiniz.",
    type: "number",
    key: "shuttleServiceCount"
  },
  {
    id: "5.7",
    title: "Servis başına ortalama yolcu sayısı",
    description: "Her servis aracının ortalama yolcu kapasitesini belirtiniz.",
    type: "number",
    key: "shuttleAvgPassengerCount"
  },
  {
    id: "5.8",
    title: "Günlük servis sefer sayısı",
    description: "Her servis için ortalama günlük yapılan sefer sayısını belirtiniz.",
    type: "number",
    key: "shuttleTripPerDay"
  },
  {
    id: "5.9",
    title: "ZEV destek seviyesi (TR.3)",
    description: "Kampüste sıfır emisyonlu araç kullanımına verilen desteği belirtiniz. Kanıt gereklidir.",
    type: "select",
    options: ["ZEV mevcut değil", "ZEV mümkün ancak pratik değil", "ZEV mevcut ama üniversite sağlamıyor", "ZEV mevcut ve ücretli", "ZEV mevcut ve ücretsiz sağlanıyor"],
    key: "zevSupportScore"
  },
  {
    id: "5.10",
    title: "Ortalama ZEV sayısı",
    description: "Kampüste bulunan günlük ortalama sıfır emisyonlu araç sayısını giriniz.",
    type: "number",
    key: "avgZEVCount"
  },
  {
    id: "5.11",
    title: "ZEV araç oranı (TR.4)",
    description: "10. sorudaki ve SI 15, 17. sorularındaki verilere göre sistem tarafından otomatik hesaplanacaktır.",
    type: "calculated",
    key: "zevPerCapitaScore"
  },
  {
    id: "5.12",
    title: "Toplam park alanı (m²)",
    description: "Üniversitedeki toplam otopark alanını giriniz.",
    type: "number",
    key: "totalParkingArea"
  },
  {
    id: "5.13",
    title: "Yer otopark oranı (TR.5)",
    description: "12. sorudaki ve SI 5. sorudaki verilere göre sistem tarafından otomatik hesaplanacaktır.",
    type: "calculated",
    key: "parkingAreaRatioScore"
  },
  {
    id: "5.14",
    title: "Park azaltma programı (TR.6)",
    description: "Son 3 yıldır yürütülen park azaltma programının seviyesini belirtiniz. Kanıt gereklidir.",
    type: "select",
    options: ["Yok", "Hazırlık aşamasında", "%10'dan az", "%10-30 azalma", "%30'dan fazla azalma veya sınırına ulaşma"],
    key: "parkingReductionProgramScore"
  },
  {
    id: "5.15",
    title: "Özel araç azaltma girişimi (TR.7)",
    description: "Özel araç kullanımını azaltmaya yönelik girişimlerin sayısını belirtiniz. Kanıt gereklidir.",
    type: "select",
    options: ["Yok", "1 girişim", "2 girişim", "3 girişim", ">3 girişim veya gerek kalmamış"],
    key: "privateVehicleReductionInitiativesScore"
  },
  {
    id: "5.16",
    title: "Yaya yolları destek seviyesi (TR.8)",
    description: "Yaya yolu desteği düzeyini belirtiniz. Kanıt gereklidir.",
    type: "select",
    options: ["Yok", "Mevcut", "Mevcut ve güvenlik için tasarlanmış", "Mevcut, güvenlik ve rahatlık için", "Mevcut, güvenlik ve rahatlık için, Engelli dostu yaya yolları mevcut"],
    key: "pedestrianPathSupportScore"
  },
  {
    id: "5.17",
    title: "Ortalama araç seyahat mesafesi (km)",
    description: "Kampüste araçların günlük ortalama seyahat mesafesini giriniz.",
    type: "number",
    key: "avgVehicleTravelDistance"
  },
  {
    id: "5.18",
    title: "Ulaşımda BİT kullanımı",
    description: "Ulaşım programlarında bilgi ve iletişim teknolojisi kullanım düzeyini belirtiniz.",
    type: "select",
    options: [
      "Yok",
      "Planlama aşamasında",
      "Uygulandı",
      "Uygulandı ve değerlendirildi",
      "Değerlendirildi ve revize ediliyor"
    ],
    key: "ictTransportationProgramLevel"
  }
];

export default TR_QUESTIONS;
