import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GreenMetricSIForm from './SI/SIForm';
import ECForm from './EC/ECForm';
import WSForm from './WS/WSForm';
import WRForm from './WR/WRForm';
import TRForm from './TR/TRForm';
import EDForm from './ED/EDForm';

const STEPS = [
  { label: "SI", title: "Kurulum ve Altyapı", icon: "🏗️", max: 1500 },
  { label: "EC", title: "Enerji ve İklim",    icon: "⚡", max: 2100 },
  { label: "WS", title: "Su Kullanımı",        icon: "💧", max: 1800 },
  { label: "WR", title: "Atık Yönetimi",       icon: "♻️", max: 1000 },
  { label: "TR", title: "Ulaşım",              icon: "🚗", max: 1800 },
  { label: "ED", title: "Eğitim & Araştırma",  icon: "📚", max: 1800 },
];

function GreenMetricCalculator() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({});
  const navigate = useNavigate();

  const handleSIComplete = (siScore) => { setScores((prev) => ({ ...prev, SI: siScore })); setStep(1); };
  const handleECComplete = (ecScore) => { setScores((prev) => ({ ...prev, EC: ecScore })); setStep(2); };
  const handleWSComplete = (wsScore) => { setScores((prev) => ({ ...prev, WS: wsScore })); setStep(3); };
  const handleWRComplete = (wrScore) => { setScores((prev) => ({ ...prev, WR: wrScore })); setStep(4); };
  const handleTRComplete = (trScore) => { setScores((prev) => ({ ...prev, TR: trScore })); setStep(5); };
  const handleEDComplete = (edScore) => { setScores((prev) => ({ ...prev, ED: edScore })); setStep(6); };

  useEffect(() => {
    if (step === 6) {
      navigate('/greenmetric/summary');
    }
  }, [step, scores, navigate]);

  const renderStep = () => {
    switch (step) {
      case 0: return <GreenMetricSIForm onComplete={handleSIComplete} />;
      case 1: return <ECForm onComplete={handleECComplete} />;
      case 2: return <WSForm onComplete={handleWSComplete} />;
      case 3: return <WRForm onComplete={handleWRComplete} />;
      case 4: return <TRForm onComplete={handleTRComplete} />;
      case 5: return <EDForm onComplete={handleEDComplete} />;
      default: return <p>Yükleniyor...</p>;
    }
  };

  const currentStep = STEPS[step] ?? STEPS[5];

  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .gm-step-pill { transition: all 0.2s ease; }
      `}</style>

      {/* Üst başlık */}
      <div style={styles.header}>
        <div style={styles.headerBadge}>🎓 UI GreenMetric Değerlendirmesi</div>
        <h1 style={styles.headerTitle}>GreenMetric Testi</h1>
        <p style={styles.headerSub}>Üniversitenizin sürdürülebilirlik performansını ölçün</p>
      </div>

      {/* Adım göstergesi */}
      <div style={styles.stepRow}>
        {STEPS.map((s, i) => {
          const isDone = i < step;
          const isActive = i === step;
          return (
            <div key={s.label} className="gm-step-pill" style={{
              ...styles.stepPill,
              background: isDone ? "#10b981" : isActive ? "#fff" : "#f3f4f6",
              color: isDone ? "#fff" : isActive ? "#059669" : "#9ca3af",
              border: isActive ? "2px solid #10b981" : isDone ? "2px solid #10b981" : "2px solid #e5e7eb",
              boxShadow: isActive ? "0 4px 12px rgba(16,185,129,0.25)" : "none",
              fontWeight: isActive ? 700 : 500,
            }}>
              <span style={{ fontSize: 16 }}>{isDone ? "✓" : s.icon}</span>
              <span style={{ fontSize: 12 }}>{s.label}</span>
            </div>
          );
        })}
      </div>

      {/* İlerleme çubuğu */}
      <div style={styles.progressWrap}>
        <div style={{ ...styles.progressFill, width: `${(step / STEPS.length) * 100}%` }} />
      </div>
      <p style={styles.progressText}>
        {step < STEPS.length
          ? `${step + 1}. kategori: ${currentStep.icon} ${currentStep.title} (Maks. ${currentStep.max} puan)`
          : "Tamamlandı!"}
      </p>

      {/* Form içeriği */}
      <div style={styles.formWrap}>
        {renderStep()}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(160deg, #f0fdf4 0%, #f8fafc 100%)",
    paddingBottom: 60,
    fontFamily: "'DM Sans', sans-serif",
  },
  header: {
    textAlign: "center",
    padding: "48px 20px 24px",
  },
  headerBadge: {
    display: "inline-block",
    background: "#d1fae5",
    color: "#065f46",
    borderRadius: 20,
    padding: "4px 16px",
    fontSize: 13,
    fontWeight: 600,
    marginBottom: 12,
  },
  headerTitle: {
    fontFamily: "'Fraunces', serif",
    fontSize: 36,
    fontWeight: 700,
    color: "#065f46",
    margin: "0 0 8px",
  },
  headerSub: {
    color: "#6b7280",
    fontSize: 15,
    margin: 0,
  },
  stepRow: {
    display: "flex",
    justifyContent: "center",
    gap: 10,
    flexWrap: "wrap",
    padding: "20px 20px 0",
  },
  stepPill: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 2,
    borderRadius: 12,
    padding: "10px 16px",
    cursor: "default",
    minWidth: 60,
  },
  progressWrap: {
    maxWidth: 600,
    margin: "16px auto 4px",
    height: 6,
    background: "#e5e7eb",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #10b981, #059669)",
    borderRadius: 4,
    transition: "width 0.4s ease",
  },
  progressText: {
    textAlign: "center",
    fontSize: 13,
    color: "#6b7280",
    margin: "6px 0 24px",
  },
  formWrap: {
    maxWidth: 860,
    margin: "0 auto",
    padding: "0 20px",
    animation: "fadeIn 0.3s ease",
  },
};

export default GreenMetricCalculator;