import React, { useEffect, useState } from "react";

// Yılın başından bu yana kaç saniye geçti?
function secondsSinceYearStart() {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  return Math.floor((now - startOfYear) / 1000);
}

// Bilimsel kaynaklara dayalı saniyedeki artış hızları
const RATES = {
  co2:     1170,     // ~37 milyar ton CO₂/yıl (IEA 2023)
  trees:   475,      // ~15 milyar ağaç/yıl (Nature 2015 / WWF)
  plastic: 12700,    // ~400 milyon ton plastik atık/yıl (UN Environment)
  water:   85000000, // ~2,700 km³ tarımsal su/yıl (FAO)
  food:    41000,    // ~1.3 milyar ton gıda israfı/yıl (FAO)
  ewaste:  1965,     // ~62 milyon ton e-atık/yıl (UN E-Waste Monitor 2023)
};

// Başlangıç değerleri = yılın başından bu yana birikmiş miktar
function getInitialValues() {
  const s = secondsSinceYearStart();
  return {
    co2:     Math.floor(s * RATES.co2),
    trees:   Math.floor(s * RATES.trees),
    plastic: Math.floor(s * RATES.plastic),
    water:   Math.floor(s * RATES.water),
    food:    Math.floor(s * RATES.food),
    ewaste:  Math.floor(s * RATES.ewaste),
  };
}

export default function Counters() {
  const [values, setValues] = useState(getInitialValues);

  useEffect(() => {
    const interval = setInterval(() => {
      setValues(prev => ({
        co2:     prev.co2     + RATES.co2,
        trees:   prev.trees   + RATES.trees,
        plastic: prev.plastic + RATES.plastic,
        water:   prev.water   + RATES.water,
        food:    prev.food    + RATES.food,
        ewaste:  prev.ewaste  + RATES.ewaste,
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const cards = [
    {
      icon: "🌫️",
      label: "CO₂ Salınımı",
      value: values.co2.toLocaleString("tr-TR") + " ton",
      desc: "Fosil yakıt ve sanayi faaliyetlerinden 2026 yılı başından bu yana salınan CO₂ miktarı.",
      source: "Kaynak: IEA 2023",
      color: "#6b7280",
    },
    {
      icon: "🌳",
      label: "Kesilen Ağaç",
      value: values.trees.toLocaleString("tr-TR") + " adet",
      desc: "Ormansızlaşma sonucu 2026 yılı başından bu yana kaybedilen ağaç sayısı.",
      source: "Kaynak: WWF",
      color: "#059669",
    },
    {
      icon: "🧴",
      label: "Plastik Atık",
      value: values.plastic.toLocaleString("tr-TR") + " kg",
      desc: "2026 yılı başından bu yana üretilen ve çevreye karışan plastik atık miktarı.",
      source: "Kaynak: UN Environment",
      color: "#3b82f6",
    },
    {
      icon: "💧",
      label: "Tarımsal Su Tüketimi",
      value: values.water.toLocaleString("tr-TR") + " litre",
      desc: "2026 yılı başından bu yana tarım alanlarında kullanılan tatlı su miktarı.",
      source: "Kaynak: FAO",
      color: "#0ea5e9",
    },
    {
      icon: "🍞",
      label: "İsraf Edilen Gıda",
      value: values.food.toLocaleString("tr-TR") + " kg",
      desc: "2026 yılı başından bu yana dünya genelinde israf edilen yenebilir gıda miktarı.",
      source: "Kaynak: FAO",
      color: "#f59e0b",
    },
    {
      icon: "📱",
      label: "Elektronik Atık",
      value: values.ewaste.toLocaleString("tr-TR") + " kg",
      desc: "2026 yılı başından bu yana atılan elektronik cihazlardan oluşan e-atık miktarı.",
      source: "Kaynak: UN E-Waste Monitor",
      color: "#8b5cf6",
    },
  ];

  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');
        .counter-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .counter-card:hover { transform: translateY(-4px); box-shadow: 0 12px 28px rgba(0,0,0,0.1) !important; }
      `}</style>

      <div style={styles.header}>
        <h1 style={styles.title}>🌍 Dünya Sayaçları</h1>
        <p style={styles.subtitle}>
          2026 yılı başından bu yana biriken çevresel etkiler — bilimsel verilere dayalı tahmin
        </p>
      </div>

      <div style={styles.grid}>
        {cards.map((card) => (
          <div key={card.label} className="counter-card" style={styles.card}>
            <div style={styles.cardIcon}>{card.icon}</div>
            <div style={styles.cardLabel}>{card.label}</div>
            <div style={{ ...styles.cardValue, color: card.color }}>{card.value}</div>
            <p style={styles.cardDesc}>{card.desc}</p>
            <span style={styles.cardSource}>{card.source}</span>
          </div>
        ))}
      </div>

      <p style={styles.disclaimer}>
        ⚠️ Bu sayaçlar <strong>temsili tahminlerdir</strong>, gerçek zamanlı ölçüm değildir.
      </p>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "60px 20px",
    fontFamily: "'DM Sans', sans-serif",
  },
  header: {
    textAlign: "center",
    marginBottom: 40,
  },
  title: {
    fontFamily: "'Fraunces', serif",
    fontSize: 42,
    fontWeight: 700,
    color: "#065f46",
    margin: "0 0 10px",
  },
  subtitle: {
    color: "#6b7280",
    fontSize: 15,
    margin: 0,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 24,
  },
  card: {
    background: "#f0fdf4",
    borderRadius: 16,
    padding: "30px 24px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
    textAlign: "center",
  },
  cardIcon: { fontSize: 40, marginBottom: 12 },
  cardLabel: {
    fontSize: 16,
    fontWeight: 600,
    color: "#111827",
    marginBottom: 8,
  },
  cardValue: {
    fontSize: 26,
    fontWeight: 700,
    fontFamily: "'Courier New', monospace",
    marginBottom: 12,
  },
  cardDesc: {
    fontSize: 13,
    color: "#6b7280",
    lineHeight: 1.6,
    margin: "0 0 8px",
  },
  cardSource: {
    fontSize: 11,
    color: "#9ca3af",
    fontStyle: "italic",
  },
  disclaimer: {
    textAlign: "center",
    marginTop: 36,
    fontSize: 13,
    color: "#9ca3af",
  },
};