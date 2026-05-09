const SI_QUESTIONS = [
  {
    id: "1.1",
    title: "Yükseköğretim kurumu türleri",
    description: "Lütfen aşağıdaki seçeneklerden birini seçin:",
    type: "select",
    options: ["Kapsayıcı", "Uzmanlaşmış yüksek öğretim kurumu"],
    key: "institutionType"
  },
  {
    id: "1.2",
    title: "İklim",
    description: "Lütfen bölgenizdeki iklimi tanımlayan aşağıdaki seçeneklerden birini seçin:",
    type: "select",
    options: [
      "Tropikal ıslak",
      "Tropikal ıslak ve kuru",
      "Yarı kurak",
      "Kurak",
      "Akdeniz",
      "Nemli subtropikal",
      "Deniz batı kıyısı/Okyanus İklimi",
      "Nemli kıta",
      "Yarı arktik"
    ],
    key: "climate"
  },
  {
    id: "1.3",
    title: "Kampüs alanı sayısı",
    description: "Lütfen üniversitenizin akademik amaçlarla faaliyet gösterdiği ayrı konumların sayısını belirtiniz.",
    type: "number",
    key: "campusCount"
  },
  {
    id: "1.4",
    title: "Kampüs ortamı",
    description: "Lütfen aşağıdaki seçeneklerden birini seçin:",
    type: "select",
    options: ["Kırsal", "Banliyö", "Kentsel", "Şehir merkezi", "Yüksek katlı bina alanı"],
    key: "campusSetting"
  },
  {
    id: "1.5",
    title: "Toplam kampüs alanı (m²)",
    description: "Lütfen kampüsünüzün toplam akademik alanını metrekare cinsinden belirtiniz.",
    type: "number",
    key: "totalCampusArea"
  },
  {
    id: "1.6",
    title: "Toplam zemin kat alanı (m²)",
    description: "Lütfen kampüsteki binaların toplam zemin kat alanını metrekare olarak belirtiniz.",
    type: "number",
    key: "groundFloorArea"
  },
  {
    id: "1.7",
    title: "Toplam bina alanı (m²)",
    description: "Zemin katlar ve diğer tüm katlar dahil olmak üzere toplam bina alanını metrekare olarak belirtiniz.",
    type: "number",
    key: "totalBuildingArea"
  },
  {
    id: "1.8",
    title: "Açık alanın toplam alana oranı (SI.1)",
    description: "5. ve 6. soruda verdiğiniz değerlere göre bu oran sistem tarafından otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "openAreaRatioScore"
  },
  {
    id: "1.9",
    title: "Orman örtüsü ile kaplı alan (m²)",
    description: "Lütfen kampüsünüzde orman örtüsüyle kaplı toplam alanı metrekare cinsinden giriniz.",
    type: "number",
    key: "forestAreaSize"
  },
  {
    id: "1.10",
    title: "Orman örtüsü oranı (SI.2)",
    description: "5. ve 9. sorularda verdiğiniz değerlere göre bu oran sistem tarafından otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "forestAreaScore"
  },
  {
    id: "1.11",
    title: "Ekili bitki örtüsü ile kaplı alan (m²)",
    description: "Çim, bahçe, yeşil çatı, dikey bahçe vb. ile kaplı toplam alanı metrekare cinsinden giriniz.",
    type: "number",
    key: "plantedAreaSize"
  },
  {
    id: "1.12",
    title: "Ekili bitki örtüsü oranı (SI.3)",
    description: "5. ve 11. sorularda verdiğiniz değerlere göre bu oran sistem tarafından otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "plantedAreaScore"
  },
  {
    id: "1.13",
    title: "Su emilimi için ayrılmış alan (m²)",
    description: "Lütfen kampüste su emilimi için ayrılmış yüzeylerin toplam alanını metrekare cinsinden giriniz.",
    type: "number",
    key: "waterAbsorbAreaSize"
  },
  {
    id: "1.14",
    title: "Su emilimi oranı (SI.4)",
    description: "5. ve 13. sorularda verdiğiniz değerlere göre bu oran sistem tarafından otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "waterAbsorbAreaScore"
  },
  {
    id: "1.15",
    title: "Toplam normal öğrenci sayısı",
    description: "Tam zamanlı ve yarı zamanlı toplam normal öğrenci sayısı.",
    type: "number",
    key: "studentCount"
  },
  {
    id: "1.16",
    title: "Toplam çevrimiçi öğrenci sayısı",
    description: "Sadece online öğrenci olarak kayıtlı öğrencilerin sayısı.",
    type: "number",
    key: "onlineStudentCount"
  },
  {
    id: "1.17",
    title: "Toplam akademik ve idari personel sayısı",
    description: "Tüm tam zamanlı personel sayısı.",
    type: "number",
    key: "staffCount"
  },
  {
    id: "1.18",
    title: "Kişi başına düşen açık alan (SI.5)",
    description: "5, 6, 15. ve 17. sorulardaki verilere göre bu oran sistem tarafından otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "openAreaPerPersonScore"
  },
  {
    id: "1.19",
    title: "Toplam üniversite bütçesi ($)",
    description: "Son 3 yıl ortalaması (USD cinsinden).",
    type: "number",
    key: "totalBudget"
  },
  {
    id: "1.20",
    title: "Sürdürülebilirlik için bütçe ($)",
    description: "Son 3 yılda sürdürülebilirliğe ayrılan bütçe (USD).",
    type: "number",
    key: "sustainabilityBudget"
  },
  {
    id: "1.21",
    title: "Sürdürülebilirlik bütçesi yüzdesi (SI.6)",
    description: "19. ve 20. sorudaki bütçe bilgileriniz kullanılarak sistem tarafından otomatik hesaplanacaktır.",
    type: "calculated",
    key: "sustainabilityBudgetRatioScore"
  },
  {
    id: "1.22",
    title: "Yıllık bakım yapılan bina alanı (m²)",
    description: "Lütfen bir yıl içinde işletme ve bakımı yapılan bina alanını (örneğin: derslik, laboratuvar, ofis) metrekare cinsinden giriniz. Bu bilgi, toplam bina alanına göre oranlanarak puanlanacaktır.",
    type: "number",
    key: "maintenanceArea"
  },
  {
    id: "1.23",
    title: "Bina işletme ve bakım yüzdesi (SI.7)",
    description: "7. ve 22. sorulardaki verilere göre bu oran sistem tarafından otomatik olarak hesaplanacaktır.",
    type: "calculated",
    key: "maintenanceScore"
  },
  {
    id: "1.24",
    title: "Engelliler ve özel ihtiyaçlar için tesisler (SI.8)",
    description: "Kampüsteki engelli ve özel ihtiyaçlı bireylere yönelik tesislerin durumu.",
    type: "select",
    options: [
      "Herhangi bir tesis bulunmamaktadır",
      "Politikalar belirlenmiş ancak henüz uygulanmamaktadır",
      "Tesisler planlama aşamasındadır",
      "Bazı binalarda kısmen tesisler mevcuttur",
      "Tüm binalarda erişilebilirlik tesisleri tam olarak sağlanmıştır"
    ],
    key: "disabilityFacilityScore"
  },
  {
    id: "1.25",
    title: "Güvenlik tesisleri (SI.9)",
    description: "Kampüste mevcut güvenlik altyapısı.",
    type: "select",
    options: [
      "Sadece pasif güvenlik önlemleri bulunmaktadır",
      "CCTV ve yardım hattı bulunmaktadır",
      "Tüm güvenlik ekipmanları eksiksiz şekilde sağlanmıştır",
      "Olaylara müdahale süresi 10 dakikadan fazladır",
      "Olaylara müdahale süresi 10 dakikadan azdır"
    ],
    key: "securityFacilityScore"
  },
  {
    id: "1.26",
    title: "Sağlık altyapı tesisleri (SI.10)",
    description: "Kampüste sağlık hizmetlerinin seviyesi nedir?",
    type: "select",
    options: [
      "Hiçbir sağlık tesisi bulunmamaktadır",
      "Temel ilk yardım hizmetleri sağlanmaktadır",
      "Klinik ve acil servis hizmetleri mevcuttur",
      "Tam donanımlı sağlık personeli ile hizmet verilmektedir",
      "Üniversiteye ait hastane ve halka açık erişim olanakları bulunmaktadır"
    ],
    key: "healthFacilityScore"
  },
  {
    id: "1.27",
    title: "Genetik koruma programları (SI.11)",
    description: "Genetik kaynakların korunmasına yönelik kampüs programı.",
    type: "select",
    options: [
      "Hazırlık aşamasında",
      "%1-25 oranında uygulanmaktadır",
      "%25-50 oranında uygulanmaktadır",
      "%50-75 oranında uygulanmaktadır",
      "%75’ten fazla uygulanmaktadır"
    ],
    key: "geneticConservationScore"
  },
  {
    id: "1.28",
    title: "BİT tabanlı altyapı yönetimi",
    description: "Kurulum ve altyapı ile ilgili tüm programlar için BİT kullanımı düzeyi.",
    type: "select",
    options: [
      "Hiçbir altyapı mevcut değildir",
      "Yalnızca planlama yapılmıştır",
      "BİT uygulamaları başlatılmıştır",
      "Uygulamalar değerlendirilmiş ve sürdürülmektedir",
      "Sistematik şekilde uygulanmakta, değerlendirilmekte ve geliştirilmektedir"
    ],
    key: "ictIntegrationScore"
  }
];

export default SI_QUESTIONS;
