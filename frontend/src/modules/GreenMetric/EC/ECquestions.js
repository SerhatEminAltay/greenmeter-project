const EC_QUESTIONS = [
  {
    id: "2.1",
    title: "Enerji tasarruflu cihaz kullanımı (EC.1)",
    description: "Kampüsünüzdeki enerji tasarruflu cihazların yüzdesi nedir?",
    type: "select",
    options: ["< %1", "%1 - 25", "> %25 - 50", "> %50 - 75", "> %75"],
    key: "efficientDeviceUsageScore"
  },
  {
    id: "2.2",
    title: "Toplam kampüs akıllı bina alanı (m²)",
    description: "Akıllı bina alanını metrekare cinsinden giriniz.",
    type: "number",
    key: "smartBuildingArea"
  },
  {
    id: "2.3",
    title: "Akıllı bina uygulama seviyesi (EC.2)",
    description: "2. ve SI 7. sorularına girilen değerlere göre otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "smartBuildingImplementationScore"
  },
  {
    id: "2.4",
    title: "Yenilenebilir enerji kaynaklarının sayısı (EC.3)",
    description: "Kampüsünüzde kullanılan yenilenebilir enerji kaynaklarının sayısını seçiniz.",
    type: "select",
    options: ["Hiçbiri", "1 kaynak", "2 kaynak", "3 kaynak", "> 3 kaynak"],
    key: "renewableEnergySourceCountScore"
  },
  {
    id: "2.5",
    title: "Yenilenebilir Enerji Kaynakları",
    description: "Lütfen kullandığınız enerji kaynaklarını seçin ve her biri için üretim miktarını girin (kWh):",
    type: "multi-energy", // özel bileşen kullanılacak
    fields: [
        { key: "biodieselProduction", label: "Biyodizel" },
        { key: "biomassProduction", label: "Temiz Biyokütle" },
        { key: "solarEnergyProduction", label: "Güneş Enerjisi" },
        { key: "geothermalProduction", label: "Jeotermal" },
        { key: "windEnergyProduction", label: "Rüzgar Gücü" },
        { key: "hydroelectricProduction", label: "Hidroelektrik" },
        { key: "cogenerationProduction", label: "Isı ve Gücü Birleştirme" }
    ]
  },
  {
    id: "2.6",
    title: "Toplam elektrik kullanımı (kWh)",
    description: "Son 12 ayda kampüste kullanılan toplam elektriği giriniz.",
    type: "number",
    key: "totalElectricityUsage"
  },
  {
    id: "2.7",
    title: "Kişi başı elektrik kullanımı (EC.4)",
    description: "6. ve SI 15. ile SI 17. sorulara girdiğiniz değerlere göre otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "electricityUsagePerCapitaScore"
  },
  {
    id: "2.8",
    title: "Yenilenebilir enerji oranı (EC.5)",
    description: "5. ve 6. sorulara girdiğiniz değerlere göre otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "renewableEnergyRatioScore"
  },
  {
    id: "2.9",
    title: "Yeşil bina uygulama unsurları (EC.6)",
    description: "Üniversitenizdeki yeşil bina uygulama unsuru sayısını seçiniz.",
    type: "select",
    options: ["Hiçbiri", "1 eleman", "2 eleman", "3 eleman", "> 3 eleman"],
    key: "greenBuildingImplementationScore"
  },
  {
    id: "2.10",
    title: "Sera gazı emisyonunu azaltma programı (EC.7)",
    description: "Üniversitenizin mevcut sera gazı azaltma programlarının kapsamını seçiniz:",
    type: "select",
    options: [
        "Hiçbiri. Azaltma programı gerekiyorsa, ancak hiçbir şey yapılmadıysa lütfen bu seçeneği seçin.",
        "Hazırlanan program (örn. fizibilite çalışması ve tanıtım)",
        "Program(lar), üç kapsam emisyonundan birini azaltmayı amaçlamaktadır (Kapsam 1 veya 2 veya 3)",
        "Program(lar), üç kapsam emisyonundan ikisini azaltmayı amaçlamaktadır (Kapsam 1 ve 2 veya Kapsam 1 ve 3 veya Kapsam 2 ve 3)",
        "Program(lar) her üç kapsam emisyonunu da azaltmayı amaçlamaktadır (Kapsam 1, 2 ve 3)"
    ],
    key: "emissionReductionProgramScore"
  },
  {
    id: "2.11.1",
    title: "Servis otobüsü sayısı",
    description: "Kampüsteki servis otobüsü sayısını giriniz.",
    type: "number",
    key: "shuttleBusCount"
  },
  {
    id: "2.11.2",
    title: "Her gün servis otobüsü için toplam sefer sayısı",
    description: "Her servis otobüsü için günlük ortalama sefer sayısını giriniz.",
    type: "number",
    key: "shuttleTripCountPerDay"
  },
  {
    id: "2.11.3",
    title: " Bir Servis Aracının kampüs içinde her gün yaklaşık seyahat mesafesi yalnızca (km)",
    description: "Her servis otobüsünün kampüs içi günlük ortalama mesafesini giriniz.",
    type: "number",
    key: "shuttleAverageDistanceKm"
  },
  {
    id: "2.11.4",
    title: "Araç sayısı",
    description: "Üniversiteye giren özel araçların sayısını giriniz.",
    type: "number",
    key: "carCount"
  },
  {
    id: "2.11.5",
    title: "Araçların ortalama mesafesi (km)",
    description: "Her aracın kampüs içi ortalama mesafesini giriniz.",
    type: "number",
    key: "carAverageDistanceKm"
  },
  {
    id: "2.11.6",
    title: "Motosiklet sayısı",
    description: "Üniversiteye giren motosikletlerin sayısını giriniz.",
    type: "number",
    key: "motorbikeCount"
  },
  {
    id: "2.11.7",
    title: "Motosikletlerin ortalama mesafesi (km)",
    description: "Motosikletlerin kampüs içi ortalama mesafesini giriniz.",
    type: "number",
    key: "motorbikeAverageDistanceKm"
  },
  {
    id: "2.11",
    title: "Toplam karbon ayak izi (metrik ton)",
    description: "6. ve 11-17. arasındaki sorularda girilen değerlere göre otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "carbonFootprint"
  },
  {
    id: "2.12",
    title: "Kişi başı karbon ayak izi puanı (EC.8)",
    description: "18. ve SI 15. ve SI 17. sorulardaki girilen değerlere göre otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "carbonFootprintPerCapitaScore"
  },
  {
    id: "2.13",
    title: "Yenilikçi program sayısı (EC.9)",
    description: "Enerji ve iklim değişikliği alanındaki yenilikçi program sayısını seçiniz.",
    type: "select",
    options: ["Hiçbiri", "1 program", "2 program", "3 program", "> 3 program"],
    key: "innovationProgramCountScore"
  },
  {
    id: "2.14",
    title: "İklim değişikliği ile ilgili üniversite program(lar)ı (EC.10)",
    description: "Aşağıdaki seçeneklerden üniversitenizdeki iklim değişikliği ile ilgili programları belirtiniz:",
    type: "select",
    options: [
        "Yok",
        "Program hazırlanıyor",
        "Çevredeki topluluklar tarafından uygulanan eğitim, eğitim materyalleri, seminerler/konferanslar ve faaliyetler düzenlenmektedir.",
        "Topluluklar tarafından ulusal düzeyde uygulanan eğitim, eğitici materyaller, seminerler / konferanslar ve faaliyetler gerçekleştirilmektedir.",
        "Topluluklar tarafından uluslararası düzeyde uygulanan eğitim, eğitim materyalleri, seminerler / konferanslar ve faaliyetler düzenlenmektedir."
    ],
    key: "climateChangeProgramScore"
  },
  {
    id: "2.15",
    title: "BİT ile izleme ve değerlendirme",
    description: "Enerji ve iklim programlarının BİT ile planlanma ve izlenme düzeyi",
    type: "select",
    options: [
      "Yok",
      "Program planlama aşamasında",
      "Uygulandı",
      "Uygulandı ve değerlendirildi",
      "Değerlendirildi ve revize ediliyor"
    ],
    key: "ictBasedProgramScore"
  }
];

export default EC_QUESTIONS;
