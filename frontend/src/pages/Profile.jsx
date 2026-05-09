import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ leed: 0, carbon: 0, greenmetric: 0, sustainability: 0 });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [meRes, leedRes, carbonRes, gmRes, susRes] = await Promise.allSettled([
          api.get("/auth/me"),
          api.get("/leed/all"),
          api.get("/carbon/all"),
          api.get("/greenmetric/summary/all"),
          api.get("/sustainability/all"),
        ]);

        if (meRes.status === "fulfilled") setUser(meRes.value.data);

        const leedData   = leedRes.status   === "fulfilled" ? leedRes.value.data   : [];
        const carbonData = carbonRes.status === "fulfilled" ? carbonRes.value.data : [];
        const gmData     = gmRes.status     === "fulfilled" ? gmRes.value.data     : [];
        const susData    = susRes.status    === "fulfilled" ? susRes.value.data    : [];

        setStats({
          leed: leedData.length,
          carbon: carbonData.length,
          greenmetric: gmData.length,
          sustainability: susData.length,
        });

        const activities = [
          ...leedData.map(t => ({
            type: "LEED",
            label: `Test #${t.testNumber}`,
            detail: `${t.totalScore} puan — ${t.leedLevel}`,
            color: "#10b981",
            icon: "🏆",
            link: "/leed",
            testNumber: t.testNumber,
            createdAt: t.createdAt,
          })),
          ...carbonData.map(t => {
                    const carbonType =
              t.calculationType === "kurumsal"
                ? "Kurumsal"
                : t.calculationType === "bireysel"
                ? "Bireysel"
                : "Karbon";

            return {
              type: `Karbon • ${carbonType}`,
              label: `Test #${t.testNumber}`,
              detail: `${t.totalEmissionTCo2e} tCO₂e — ${t.emissionLevel}`,
              color: "#f59e0b",
              icon: "🌍",
              link: "/carbon",
              testNumber: t.testNumber,
              createdAt: t.createdAt,
            };
          }),
          ...gmData.map(t => ({
            type: "GreenMetric",
            label: `Test #${t.testNumber}`,
            detail: `${t.totalScore100?.toFixed(1)} / 100 puan`,
            color: "#3b82f6",
            icon: "🎓",
            link: "/greenmetric",
            testNumber: t.testNumber,
            createdAt: t.createdAt,
          })),
          ...susData.map(t => ({
            type: "Sürdürülebilirlik",
            label: `Test #${t.testNumber}`,
            detail: `${t.totalScore} puan`,
            color: "#8b5cf6",
            icon: "♻️",
            link: "/sustainability",
            testNumber: t.testNumber,
            createdAt: t.createdAt,
          })),
        ]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 6);

        setRecentActivity(activities);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  if (loading) return (
    <div style={styles.loadingWrap}>
      <div style={styles.spinner} />
      <p style={{ color: "#6b7280", marginTop: 16 }}>Yükleniyor...</p>
    </div>
  );

    const formatActivityTime = (dateValue) => {
    if (!dateValue) return "";

    const date = new Date(dateValue);
    const now = new Date();
    const diffMs = now - date;
    const diffMin = Math.floor(diffMs / 60000);
    const diffHour = Math.floor(diffMin / 60);

    if (diffMin < 1) return "Az önce";
    if (diffMin < 60) return `${diffMin} dk önce`;
    if (diffHour < 24) return `Bugün ${date.toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
    })}`;

    return date.toLocaleDateString("tr-TR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };
  const totalTests = stats.leed + stats.carbon + stats.greenmetric + stats.sustainability;

  const moduleCards = [
    { label: "LEED Testi",        count: stats.leed,           icon: "🏆", color: "#10b981", bg: "#ecfdf5", link: "/leed" },
    { label: "Karbon Ayak İzi",   count: stats.carbon,         icon: "🌍", color: "#f59e0b", bg: "#fffbeb", link: "/carbon" },
    { label: "GreenMetric",       count: stats.greenmetric,    icon: "🎓", color: "#3b82f6", bg: "#eff6ff", link: "/greenmetric" },
    { label: "Sürdürülebilirlik", count: stats.sustainability, icon: "♻️", color: "#8b5cf6", bg: "#f5f3ff", link: "/sustainability" },
  ];

  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:wght@600;700&display=swap');
        .profile-page * { box-sizing: border-box; }
        .mod-card { transition: transform 0.18s ease, box-shadow 0.18s ease; }
        .mod-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.10) !important; }
        .activity-row { transition: background 0.15s; }
        .activity-row:hover { background: #f9fafb; }
        .action-btn { transition: all 0.18s ease; }
        .action-btn:hover { transform: translateY(-2px); opacity: 0.9; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div className="profile-page" style={styles.container}>

        <div style={styles.heroCard}>
          <div style={styles.avatarRing}>
            <div style={styles.avatar}>
              {user ? (user.name?.[0] ?? "?").toUpperCase() : "?"}
            </div>
          </div>
          <div style={styles.heroInfo}>
            <h1 style={styles.heroName}>
              {user ? `${user.name} ${user.surname}` : "Kullanıcı"}
            </h1>
            <p style={styles.heroEmail}>{user?.email ?? "—"}</p>
            <div style={styles.heroBadges}>
              {user?.userType && (
                <span style={styles.badge(user.userType === "kurumsal" ? "#3b82f6" : "#10b981")}>
                  {user.userType === "kurumsal" ? "🏢 Kurumsal" : "👤 Bireysel"}
                </span>
              )}
              {user?.institutionName && (
                <span style={styles.badge("#6b7280")}>{user.institutionName}</span>
              )}
              {user?.country && (
                <span style={styles.badge("#9ca3af")}>🌐 {user.country}</span>
              )}
            </div>
          </div>
          <div style={styles.totalBadge}>
            <span style={styles.totalNum}>{totalTests}</span>
            <span style={styles.totalLabel}>toplam test</span>
          </div>
        </div>

        <h2 style={styles.sectionTitle}>Test İstatistikleri</h2>
        <div style={styles.moduleGrid}>
          {moduleCards.map(m => (
            <Link to={m.link} key={m.label} style={{ textDecoration: "none" }}>
              <div className="mod-card" style={{ ...styles.moduleCard, background: m.bg, borderTop: `3px solid ${m.color}` }}>
                <span style={styles.moduleIcon}>{m.icon}</span>
                <span style={{ ...styles.moduleCount, color: m.color }}>{m.count}</span>
                <span style={styles.moduleLabel}>{m.label}</span>
                <span style={{ ...styles.moduleSubLabel, color: m.color }}>test yapıldı</span>
              </div>
            </Link>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>Son Aktiviteler</h2>
        {recentActivity.length === 0 ? (
          <div style={styles.emptyBox}>
            <span style={{ fontSize: 40 }}>🌱</span>
            <p style={{ color: "#6b7280", marginTop: 8 }}>Henüz test yapılmamış.</p>
          </div>
        ) : (
          <div style={styles.activityList}>
            {recentActivity.map((a, i) => (
              <Link to={a.link} key={i} style={{ textDecoration: "none" }}>
                <div className="activity-row" style={styles.activityRow}>
                  <div style={{ ...styles.activityDot, background: a.color }} />
                  <div style={styles.activityIconWrap}>
                    <span style={styles.activityIcon}>{a.icon}</span>
                  </div>
                  <div style={styles.activityText}>
                    <span style={styles.activityType}>{a.type}</span>
                    <span style={styles.activityLabel}>{a.label}</span>
                  </div>
                  <div style={styles.activityRight}>
                    <span style={styles.activityDetail}>{a.detail}</span>
                    <span style={styles.activityTime}>{formatActivityTime(a.createdAt)}</span>
                  </div>
                  <span style={{ color: "#9ca3af", fontSize: 18 }}>›</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <h2 style={styles.sectionTitle}>Yeni Test Başlat</h2>
        <div style={styles.actionGrid}>
          {moduleCards.map(m => (
            <Link to={m.link} key={m.label} style={{ textDecoration: "none" }}>
              <button className="action-btn" style={{ ...styles.actionBtn, background: m.color }}>
                {m.icon} {m.label}
              </button>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(160deg, #f0fdf4 0%, #f8fafc 100%)",
    paddingTop: 32,
    paddingBottom: 60,
    fontFamily: "'DM Sans', sans-serif",
  },
  container: { maxWidth: 860, margin: "0 auto", padding: "0 20px" },
  loadingWrap: {
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", minHeight: "60vh",
  },
  spinner: {
    width: 40, height: 40,
    border: "4px solid #d1fae5",
    borderTop: "4px solid #10b981",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
  heroCard: {
    background: "#fff", borderRadius: 20, padding: "32px 36px",
    display: "flex", alignItems: "center", gap: 24,
    boxShadow: "0 4px 24px rgba(16,185,129,0.08)",
    marginBottom: 36, flexWrap: "wrap",
  },
  avatarRing: {
    padding: 3, borderRadius: "50%",
    background: "linear-gradient(135deg, #10b981, #3b82f6)", flexShrink: 0,
  },
  avatar: {
    width: 72, height: 72, borderRadius: "50%",
    background: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 28, fontWeight: 700, color: "#10b981",
    fontFamily: "'Fraunces', serif",
  },
  heroInfo: { flex: 1, minWidth: 160 },
  heroName: {
    fontFamily: "'Fraunces', serif", fontSize: 26, fontWeight: 700,
    color: "#111827", margin: 0,
  },
  heroEmail: { color: "#6b7280", fontSize: 14, margin: "4px 0 10px" },
  heroBadges: { display: "flex", flexWrap: "wrap", gap: 8 },
  badge: (color) => ({
    background: color + "18", color: color,
    border: `1px solid ${color}33`, borderRadius: 20,
    padding: "3px 12px", fontSize: 13, fontWeight: 500,
  }),
  totalBadge: {
    display: "flex", flexDirection: "column", alignItems: "center",
    background: "#f0fdf4", borderRadius: 16, padding: "16px 24px", minWidth: 90,
  },
  totalNum: {
    fontFamily: "'Fraunces', serif", fontSize: 36, fontWeight: 700,
    color: "#10b981", lineHeight: 1,
  },
  totalLabel: { fontSize: 12, color: "#6b7280", marginTop: 4 },
  sectionTitle: {
    fontFamily: "'Fraunces', serif", fontSize: 18, fontWeight: 600,
    color: "#065f46", marginBottom: 16, paddingBottom: 8,
    borderBottom: "2px solid #d1fae5",
  },
  moduleGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 16, marginBottom: 36,
  },
  moduleCard: {
    borderRadius: 16, padding: "24px 20px",
    display: "flex", flexDirection: "column", alignItems: "center",
    boxShadow: "0 2px 12px rgba(0,0,0,0.05)", cursor: "pointer",
  },
  moduleIcon: { fontSize: 28, marginBottom: 8 },
  moduleCount: { fontSize: 36, fontWeight: 700, fontFamily: "'Fraunces', serif", lineHeight: 1 },
  moduleLabel: { fontSize: 13, color: "#374151", fontWeight: 600, marginTop: 6, textAlign: "center" },
  moduleSubLabel: { fontSize: 12, marginTop: 2 },
  activityList: {
    background: "#fff", borderRadius: 16,
    boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
    overflow: "hidden", marginBottom: 36,
  },
  activityRow: {
    display: "flex", alignItems: "center", gap: 14,
    padding: "14px 20px", borderBottom: "1px solid #f3f4f6",
    cursor: "pointer",
  },
  activityDot: { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  activityIconWrap: {
    width: 36, height: 36, borderRadius: 10, background: "#f9fafb",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 18, flexShrink: 0,
  },
  activityIcon: {},
  activityText: { flex: 1, display: "flex", flexDirection: "column" },
  activityType: { fontSize: 12, color: "#9ca3af", fontWeight: 500 },
  activityLabel: { fontSize: 14, color: "#111827", fontWeight: 600 },
  activityDetail: { fontSize: 13, color: "#6b7280", marginRight: 8 },
  emptyBox: {
    background: "#fff", borderRadius: 16, padding: 40, textAlign: "center",
    boxShadow: "0 2px 12px rgba(0,0,0,0.05)", marginBottom: 36,
  },
  actionGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 12, marginBottom: 16,
  },
  actionBtn: {
    border: "none", borderRadius: 12, padding: "14px 20px",
    color: "#fff", fontWeight: 600, fontSize: 14,
    cursor: "pointer", width: "100%",
    fontFamily: "'DM Sans', sans-serif",
    boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
    display: "flex", alignItems: "center", gap: 8, justifyContent: "center",
  },
    activityRight: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 3,
    marginRight: 8,
  },

  activityTime: {
    fontSize: 11,
    color: "#9ca3af",
  },
};