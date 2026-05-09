import React, { useEffect, useState } from "react";
import api from "../services/api";
import { GM_ALL_RANKINGS, TOTAL_UNIVERSITIES } from "../data/gmRankings";

const TABS = [
  { key: "leed",           label: "LEED",             icon: "🏆", color: "#10b981", bg: "#ecfdf5" },
  { key: "carbon",         label: "Karbon Ayak İzi",  icon: "🌍", color: "#f59e0b", bg: "#fffbeb" },
  { key: "greenmetric",    label: "GreenMetric",      icon: "🎓", color: "#3b82f6", bg: "#eff6ff" },
  { key: "sustainability", label: "Sürdürülebilirlik", icon: "♻️", color: "#8b5cf6", bg: "#f5f3ff" },
];

export default function History() {
  const [activeTab, setActiveTab] = useState("leed");
  const [data, setData] = useState({ leed: [], carbon: [], greenmetric: [], sustainability: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      const [leedRes, carbonRes, gmRes, susRes] = await Promise.allSettled([
        api.get("/leed/all"),
        api.get("/carbon/all"),
        api.get("/greenmetric/summary/all"),
        api.get("/sustainability/all"),
      ]);
      setData({
        leed:           leedRes.status   === "fulfilled" ? leedRes.value.data   : [],
        carbon:         carbonRes.status === "fulfilled" ? carbonRes.value.data : [],
        greenmetric:    gmRes.status     === "fulfilled" ? gmRes.value.data     : [],
        sustainability: susRes.status    === "fulfilled" ? susRes.value.data    : [],
      });
      setLoading(false);
    };
    fetchAll();
  }, []);

  const tab = TABS.find(t => t.key === activeTab);

  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:wght@600;700&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        .hist-tab { transition: all 0.18s ease; cursor: pointer; }
        .hist-tab:hover { opacity: 0.85; }
        .hist-card { transition: transform 0.15s ease, box-shadow 0.15s ease; }
        .hist-card:hover { transform: translateY(-3px); box-shadow: 0 10px 28px rgba(0,0,0,0.09) !important; }
      `}</style>

      <div style={styles.container}>
        <h1 style={styles.pageTitle}>📋 Geçmiş Test Sonuçları</h1>
        <p style={styles.pageSubtitle}>Daha önce yaptığın tüm testlerin sonuçlarını buradan görebilirsin.</p>

        {/* Sekmeler */}
        <div style={styles.tabRow}>
          {TABS.map(t => (
            <button
              key={t.key}
              className="hist-tab"
              onClick={() => setActiveTab(t.key)}
              style={{
                ...styles.tabBtn,
                background: activeTab === t.key ? t.color : "#fff",
                color: activeTab === t.key ? "#fff" : "#6b7280",
                border: `2px solid ${activeTab === t.key ? t.color : "#e5e7eb"}`,
                boxShadow: activeTab === t.key ? `0 4px 14px ${t.color}44` : "none",
              }}
            >
              {t.icon} {t.label}
              <span style={{
                ...styles.tabCount,
                background: activeTab === t.key ? "rgba(255,255,255,0.25)" : "#f3f4f6",
                color: activeTab === t.key ? "#fff" : "#9ca3af",
              }}>
                {data[t.key].length}
              </span>
            </button>
          ))}
        </div>

        {/* İçerik */}
        {loading ? (
          <div style={styles.centerBox}>
            <div style={styles.spinner} />
          </div>
        ) : data[activeTab].length === 0 ? (
          <div style={styles.emptyBox}>
            <span style={{ fontSize: 48 }}>{tab.icon}</span>
            <p style={{ color: "#6b7280", marginTop: 12, fontSize: 15 }}>
              Henüz {tab.label} testi yapılmamış.
            </p>
          </div>
        ) : (
          <div style={styles.cardGrid}>
            {data[activeTab].map((item, i) => (
              <div key={i} className="hist-card" style={{ ...styles.card, borderTop: `3px solid ${tab.color}` }}>
                {activeTab === "leed"           && <LeedCard item={item} color={tab.color} bg={tab.bg} />}
                {activeTab === "carbon"         && <CarbonCard item={item} color={tab.color} bg={tab.bg} />}
                {activeTab === "greenmetric"    && <GreenMetricCard item={item} color={tab.color} bg={tab.bg} />}
                {activeTab === "sustainability" && <SustainabilityCard item={item} color={tab.color} bg={tab.bg} />}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── LEED Kartı ──────────────────────────────────────────────
function LeedCard({ item, color, bg }) {
  const levelColor = {
    Platinum: "#7c3aed", Gold: "#d97706", Silver: "#6b7280", Certified: "#10b981"
  }[item.leedLevel] ?? "#9ca3af";

  return (
    <>
      <div style={styles.cardHeader}>
        <span style={styles.cardTestNum}>Test #{item.testNumber}</span>
        <span style={{ ...styles.levelBadge, background: levelColor + "18", color: levelColor, border: `1px solid ${levelColor}33` }}>
          {item.leedLevel}
        </span>
      </div>
      <div style={styles.scoreRow}>
        <span style={{ ...styles.bigScore, color }}>
          {item.totalScore}
        </span>
        <span style={styles.scoreSub}>/ 110 puan</span>
      </div>
      <div style={styles.subGrid}>
        {[
          ["🔄 Bütünleşik Tasarım Süreci", item.integrativeScore,  1],
          ["📍 Lokasyon ve Ulaşım", item.locationScore,     16],
          ["🌱 Sürdürülebilir Araziler",    item.siteScore,         10],
          ["💧 Su Verimliliği", item.waterScore,        11],
          ["⚡ Enerji ve Atmosfer",  item.energyScore,       33],
          ["🧱 Malzeme ve Kaynaklar",        item.materialScore,     13],
          ["🏭 İç Mekân Çevresel Kalitesi",   item.indoorScore,       16],
          ["💡 Yenilik",        item.innovationScore,    6],
          ["🌍 Bölgesel Öncelik",  item.regionalScore,      4],
        ].map(([label, score, max]) => (
          <div key={label} style={styles.subItem}>
            <span style={styles.subLabel}>{label}</span>
            <div style={styles.barWrap}>
              <div style={{ ...styles.barFill, width: `${(score / max) * 100}%`, background: color }} />
            </div>
            <span style={styles.subScore}>{score}/{max}</span>
          </div>
        ))}
      </div>
    </>
  );
}

// ── Karbon Kartı ─────────────────────────────────────────────
function CarbonCard({ item, color }) {
  const isKurumsal = item.calculationType === "kurumsal";
  return (
    <>
      <div style={styles.cardHeader}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span style={styles.cardTestNum}>Test #{item.testNumber}</span>
          <span style={{ fontSize: 11, color: "#9ca3af", fontWeight: 500 }}>
            {isKurumsal ? "🏢 Kurumsal" : "👤 Bireysel"}
          </span>
        </div>
        <span style={{ ...styles.levelBadge, background: color + "18", color, border: `1px solid ${color}33` }}>
          {item.emissionLevel}
        </span>
      </div>
      <div style={styles.scoreRow}>
        <span style={{ ...styles.bigScore, color }}>{item.totalEmissionTCo2e}</span>
        <span style={styles.scoreSub}>tCO₂e / yıl</span>
      </div>
      <div style={styles.subGrid}>
        {isKurumsal ? [
          ["🏭 Kapsam 1", item.scope1Emission],
          ["⚡ Kapsam 2", item.scope2Emission],
          ["🚗 Kapsam 3", item.scope3Emission],
        ].map(([label, val]) => (
          <div key={label} style={styles.subItemSimple}>
            <span style={styles.subLabel}>{label}</span>
            <span style={{ ...styles.subScore, color }}>{val?.toFixed(1)} kg</span>
          </div>
        )) : [
          ["⚡ Elektrik",  item.electricityEmission],
          ["🔥 Doğalgaz",  item.gasEmission],
          ["🚗 Ulaşım",    item.transportEmission],
          ["✈️ Uçuş",      item.flightEmission],
          ["🥩 Beslenme",  item.dietEmission],
          ["🗑️ Atık",      item.wasteEmission],
        ].map(([label, val]) => (
          <div key={label} style={styles.subItemSimple}>
            <span style={styles.subLabel}>{label}</span>
            <span style={{ ...styles.subScore, color }}>{val?.toFixed(1)} kg</span>
          </div>
        ))}
      </div>
    </>
  );
}

// ── GreenMetric Kartı ────────────────────────────────────────
function GreenMetricCard({ item, color }) {
  const score = item.totalScore10k ?? 0;

  // Sıralama hesapla — tüm 1745 üniversiteyle karşılaştır
  const above = GM_ALL_RANKINGS.filter(u => u.score > score);
  const estimatedRank = above.length + 1;
  const prevUniv = GM_ALL_RANKINGS.find(u => u.score > score && 
    GM_ALL_RANKINGS.filter(x => x.score > score).indexOf(u) === above.length - 1) 
    ?? GM_ALL_RANKINGS[above.length - 1] ?? null;
  const nextUniv = GM_ALL_RANKINGS.find(u => u.score <= score) ?? null;

  const categories = [
    ["🏗️ SI", item.siScore, 1500],
    ["⚡ EC", item.ecScore, 2100],
    ["💧 WS", item.wsScore, 1800],
    ["♻️ WR", item.wrScore, 1000],
    ["🚗 TR", item.trScore, 1800],
    ["📚 ED", item.edScore, 1800],
  ];

  return (
    <>
      <div style={styles.cardHeader}>
        <span style={styles.cardTestNum}>Test #{item.testNumber}</span>
        <span style={{ ...styles.levelBadge, background: color + "18", color, border: `1px solid ${color}33` }}>
          {item.totalScore100?.toFixed(1)} / 100
        </span>
      </div>
      <div style={styles.scoreRow}>
        <span style={{ ...styles.bigScore, color }}>{item.totalScore10k?.toFixed(0)}</span>
        <span style={styles.scoreSub}>/ 10.000 puan</span>
      </div>

      {/* Sıralama Kutusu */}
      <div style={{ ...styles.rankBox, borderColor: color + "44", background: color + "08" }}>
        <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 4 }}>
          🏅 UI GreenMetric 2025 — {TOTAL_UNIVERSITIES} üniversite arasında
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, color, fontFamily: "'Fraunces', serif" }}>
          ~{estimatedRank}. sıra
        </div>
        {prevUniv && nextUniv && (
          <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 6, lineHeight: 1.8 }}>
            <span style={{ color: "#10b981" }}>▲</span> {prevUniv.name} ({prevUniv.score.toLocaleString()} puan)<br />
            <span style={{ color: "#ef4444" }}>▼</span> {nextUniv.name} ({nextUniv.score.toLocaleString()} puan)
          </div>
        )}
      </div>

      <div style={styles.subGrid}>
        {categories.map(([label, score, max]) => (
          <div key={label} style={styles.subItem}>
            <span style={styles.subLabel}>{label}</span>
            <div style={styles.barWrap}>
              <div style={{ ...styles.barFill, width: `${((score ?? 0) / max) * 100}%`, background: color }} />
            </div>
            <span style={styles.subScore}>{score ?? 0}/{max}</span>
          </div>
        ))}
      </div>
    </>
  );
}

// ── Sürdürülebilirlik Kartı ──────────────────────────────────
function SustainabilityCard({ item, color }) {
  const pct = Math.round((item.totalScore / 75) * 100);
  return (
    <>
      <div style={styles.cardHeader}>
        <span style={styles.cardTestNum}>Test #{item.testNumber}</span>
        <span style={{ ...styles.levelBadge, background: color + "18", color, border: `1px solid ${color}33` }}>
          %{pct}
        </span>
      </div>
      <div style={styles.scoreRow}>
        <span style={{ ...styles.bigScore, color }}>{item.totalScore}</span>
        <span style={styles.scoreSub}>/ 75 puan</span>
      </div>
      <div style={{ padding: "12px 0 4px" }}>
        <div style={styles.barWrapFull}>
          <div style={{ ...styles.barFill, width: `${pct}%`, background: color, height: "100%", borderRadius: 8 }} />
        </div>
        <p style={{ fontSize: 13, color: "#6b7280", marginTop: 12, lineHeight: 1.5 }}>
          {item.feedbackMessage}
        </p>
      </div>
    </>
  );
}

// ── Stiller ──────────────────────────────────────────────────
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(160deg, #f0fdf4 0%, #f8fafc 100%)",
    paddingTop: 32, paddingBottom: 60,
    fontFamily: "'DM Sans', sans-serif",
  },
  container: { maxWidth: 960, margin: "0 auto", padding: "0 20px" },
  pageTitle: {
    fontFamily: "'Fraunces', serif", fontSize: 28, fontWeight: 700,
    color: "#065f46", margin: "0 0 6px",
  },
  pageSubtitle: { color: "#6b7280", fontSize: 14, margin: "0 0 28px" },

  tabRow: { display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 28 },
  tabBtn: {
    display: "flex", alignItems: "center", gap: 8,
    padding: "10px 18px", borderRadius: 12,
    fontWeight: 600, fontSize: 14, cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
  },
  tabCount: {
    borderRadius: 20, padding: "2px 8px", fontSize: 12, fontWeight: 700,
  },

  centerBox: { display: "flex", justifyContent: "center", padding: 60 },
  spinner: {
    width: 40, height: 40, border: "4px solid #d1fae5",
    borderTop: "4px solid #10b981", borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
  emptyBox: {
    background: "#fff", borderRadius: 16, padding: 48,
    textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
  },

  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(420px, 1fr))",
    gap: 20,
  },
  card: {
    background: "#fff", borderRadius: 16, padding: "20px 22px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  },

  rankBox: {
    border: "1px solid",
    borderRadius: 12,
    padding: "10px 14px",
    marginBottom: 14,
  },
  
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  cardTestNum: { fontFamily: "'Fraunces', serif", fontSize: 16, fontWeight: 700, color: "#111827" },
  levelBadge: { borderRadius: 20, padding: "3px 12px", fontSize: 12, fontWeight: 600 },

  scoreRow: { display: "flex", alignItems: "baseline", gap: 6, marginBottom: 16 },
  bigScore: { fontFamily: "'Fraunces', serif", fontSize: 42, fontWeight: 700, lineHeight: 1 },
  scoreSub: { fontSize: 13, color: "#9ca3af" },

  subGrid: { display: "flex", flexDirection: "column", gap: 8 },
  subItem: { display: "flex", alignItems: "center", gap: 8, minHeight: 24 },
  subItemSimple: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 },
  subLabel: { fontSize: 11, color: "#6b7280", width: 140, flexShrink: 0, lineHeight: 1.3 },
  barWrap: { flex: 1, height: 6, background: "#f3f4f6", borderRadius: 4, overflow: "hidden", minWidth: 60, maxWidth: 120 },
  barFill: { height: "100%", borderRadius: 4, transition: "width 0.4s ease" },
  barWrapFull: { width: "100%", height: 12, background: "#f3f4f6", borderRadius: 8, overflow: "hidden" },
  subScore: { fontSize: 11, color: "#9ca3af", whiteSpace: "nowrap", textAlign: "right", flexShrink: 0 },
};