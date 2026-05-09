const WS_QUESTIONS = [
  {
    id: "3.1",
    title: "Üniversite atıkları için 3R (Azalt, Yeniden Kullan, Geri Dönüştür) programı (WS.1)",
    description: "Üniversitenizde 3R programlarının uygulanma düzeyini seçiniz.",
    type: "select",
    options: ["Hiçbiri", "Hazırlanıyor", "%1 - 50", "> %50 - 75", "> %75"],
    key: "threeRProgramScore"
  },
  {
    id: "3.2",
    title: "Kağıt ve plastik kullanımını azaltma programı (WS.2)",
    description: "Kağıt/plastik kullanımını azaltmak için uygulanan program sayısını belirtiniz.",
    type: "select",
    options: ["Hiçbiri", "1-3 program", "4-6 program", "7-10 program", "10’dan fazla"],
    key: "paperPlasticReductionScore"
  },
  {
    id: "3.3",
    title: "Üretilen toplam organik atık (ton)",
    description: "Son 12 ayda üretilen organik atık miktarı (ton).",
    type: "number",
    key: "totalOrganicWaste"
  },
  {
    id: "3.4",
    title: "İşlenen toplam organik atık (ton)",
    description: "Son 12 ayda işlenen organik atık miktarı (ton).",
    type: "number",
    key: "processedOrganicWaste"
  },
  {
    id: "3.5",
    title: "Organik atık bertaraf yöntemi (WS.3)",
    description: "3. ve 4. sorulardaki verilere göre otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "organicWasteTreatmentScore"
  },
  {
    id: "3.6",
    title: "Üretilen toplam inorganik atık (ton)",
    description: "Son 12 ayda üretilen inorganik atık miktarı (ton).",
    type: "number",
    key: "totalInorganicWaste"
  },
  {
    id: "3.7",
    title: "İşlenen toplam inorganik atık (ton)",
    description: "Son 12 ayda işlenen inorganik atık miktarı (ton).",
    type: "number",
    key: "processedInorganicWaste"
  },
  {
    id: "3.8",
    title: "İnorganik atık işleme durumu (WS.4)",
    description: "6. ve 7. sorulardaki verilere göre otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "inorganicWasteTreatmentScore"
  },
  {
    id: "3.9",
    title: "Üretilen toplam zehirli atık (ton)",
    description: "Son 12 ayda üretilen zehirli atık miktarı (ton).",
    type: "number",
    key: "totalToxicWaste"
  },
  {
    id: "3.10",
    title: "İşlenen toplam zehirli atık (ton)",
    description: "Son 12 ayda işlenen zehirli atık miktarı (ton).",
    type: "number",
    key: "processedToxicWaste"
  },
  {
    id: "3.11",
    title: "Zehirli atık arıtma durumu (WS.5)",
    description: "9. ve 10. sorulardaki verilere göre otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "toxicWasteTreatmentScore"
  },
  {
    id: "3.12",
    title: "Kanalizasyon bertarafı yöntemi (WS.6)",
    description: "Atık su bertaraf yöntemini seçiniz.",
    type: "select",
    options: [
      "İşlenmeden su yollarına",
      "Ön arıtma",
      "Birincil arıtma",
      "İkincil arıtma",
      "Üçüncül arıtma"
    ],
    key: "sewageTreatmentScore"
  },
  {
    id: "3.13",
    title: "BİT ile Atık Yönetimi Seviyesi",
    description: "BİT kullanımıyla atık yönetimi programlarının izlenme ve değerlendirme düzeyi.",
    type: "select",
    options: [
      "Yok",
      "Planlama aşamasında",
      "Uygulandı",
      "Uygulandı ve değerlendirildi",
      "Uygulandı, değerlendirildi ve revize ediliyor"
    ],
    key: "ictWasteManagementLevel"
  }
];

export default WS_QUESTIONS;
