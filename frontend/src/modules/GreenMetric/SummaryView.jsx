import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { GM_ALL_RANKINGS, TOTAL_UNIVERSITIES } from '../../data/gmRankings';

function SummaryView() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [testNumber, setTestNumber] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get('/greenmetric/summary/latest-test-number');
        const latest = res.data;
        setTestNumber(latest);
        const summaryRes = await api.get(`/greenmetric/summary/${latest}`);
        setSummary(summaryRes.data);
      } catch (error) {
        console.error('Özet verisi alınamadı:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (loading) return <p className="p-4 text-gray-700">Yükleniyor...</p>;
  if (!summary) return <p className="p-4 text-red-600">Özet verisi bulunamadı.</p>;

  // Sıralama hesapla
  const score = summary.totalScore10k ?? 0;
  const above = GM_ALL_RANKINGS.filter(u => u.score > score);
  const estimatedRank = above.length + 1;
  const prevUniv = above.length > 0 ? above[above.length - 1] : null;
  const nextUniv = GM_ALL_RANKINGS.find(u => u.score <= score) ?? null;

  return (
    <div className="summary-container">
      <style>{`
        .summary-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
        }
        .summary-header {
          text-align: center;
          margin-bottom: 32px;
        }
        .summary-header h2 {
          font-size: 2rem;
          color: #059669;
        }
        .summary-header p {
          color: #6b7280;
          font-size: 0.9rem;
        }
        .summary-table {
          width: 100%;
          border-collapse: collapse;
          background-color: #f9fafb;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
          border-radius: 12px;
          overflow: hidden;
        }
        .summary-table th, .summary-table td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
        }
        .summary-table thead {
          background-color: #f3f4f6;
          text-align: left;
        }
        .summary-table tfoot {
          background-color: #f9fafb;
          font-weight: bold;
        }
        .score-highlight {
          background-color: #10b981;
          color: white;
          font-size: 1.5rem;
          padding: 10px 20px;
          font-family: 'Courier New', monospace;
          display: inline-block;
          border-radius: 8px;
        }
        .percentage-bar {
          background-color: #d1fae5;
          height: 16px;
          border-radius: 8px;
          overflow: hidden;
          margin-top: 4px;
        }
        .percentage-bar-inner {
          background-color: #10b981;
          height: 100%;
        }
        .rank-box {
          margin-top: 32px;
          background: #f0fdf4;
          border: 1px solid #a7f3d0;
          border-radius: 16px;
          padding: 24px 28px;
          text-align: center;
        }
        .rank-box-title {
          font-size: 13px;
          color: #6b7280;
          margin-bottom: 8px;
        }
        .rank-number {
          font-size: 48px;
          font-weight: 700;
          color: #059669;
          line-height: 1;
          margin-bottom: 8px;
        }
        .rank-sub {
          font-size: 13px;
          color: #6b7280;
        }
        .rank-neighbors {
          margin-top: 16px;
          display: flex;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;
        }
        .rank-neighbor {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 10px 16px;
          font-size: 12px;
          color: #374151;
          text-align: left;
          min-width: 200px;
        }
        .rank-neighbor-label {
          font-size: 11px;
          color: #9ca3af;
          margin-bottom: 4px;
        }
        .rank-neighbor-name {
          font-weight: 600;
          color: #111827;
        }
        .rank-neighbor-score {
          color: #059669;
          font-weight: 600;
        }
      `}</style>

      <div className="summary-header">
        <h2>GreenMetric Test Özeti</h2>
        <p>Test No: {testNumber}</p>
      </div>

      <table className="summary-table">
        <thead>
          <tr>
            <th>Kategori</th>
            <th>Puan</th>
            <th>Maks.</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>🏗️ Kurulum ve Altyapı (SI)</td><td>{summary.siScore ?? '–'}</td><td style={{color:'#9ca3af'}}>1500</td></tr>
          <tr><td>⚡ Enerji ve İklim (EC)</td><td>{summary.ecScore ?? '–'}</td><td style={{color:'#9ca3af'}}>2100</td></tr>
          <tr><td>💧 Su Kullanımı (WS)</td><td>{summary.wsScore ?? '–'}</td><td style={{color:'#9ca3af'}}>1800</td></tr>
          <tr><td>♻️ Atık Yönetimi (WR)</td><td>{summary.wrScore ?? '–'}</td><td style={{color:'#9ca3af'}}>1000</td></tr>
          <tr><td>🚗 Ulaşım (TR)</td><td>{summary.trScore ?? '–'}</td><td style={{color:'#9ca3af'}}>1800</td></tr>
          <tr><td>📚 Eğitim & Araştırma (ED)</td><td>{summary.edScore ?? '–'}</td><td style={{color:'#9ca3af'}}>1800</td></tr>
        </tbody>
        <tfoot>
          <tr>
            <td>Toplam (10.000 üzerinden)</td>
            <td colSpan={2}>
              <div className="score-highlight">{summary.totalScore10k?.toFixed(2)}</div>
            </td>
          </tr>
          <tr>
            <td>Yüzdelik Skor</td>
            <td colSpan={2}>
              <span>{summary.totalScore100?.toFixed(2)}%</span>
              <div className="percentage-bar">
                <div className="percentage-bar-inner" style={{ width: `${summary.totalScore100}%` }} />
              </div>
            </td>
          </tr>
        </tfoot>
      </table>

      {/* Sıralama Kutusu */}
      <div className="rank-box">
        <div className="rank-box-title">
          🏅 UI GreenMetric 2025 Dünya Sıralaması — {TOTAL_UNIVERSITIES.toLocaleString()} üniversite arasında
        </div>
        <div className="rank-number">~{estimatedRank}. sıra</div>
        <div className="rank-sub">
          {estimatedRank <= 250
            ? `🎉 İlk 250 içindesiniz!`
            : estimatedRank <= 500
            ? `İlk 500 içindesiniz`
            : `${TOTAL_UNIVERSITIES} üniversite arasında tahmini konumunuz`}
        </div>

        {(prevUniv || nextUniv) && (
          <div className="rank-neighbors">
            {prevUniv && (
              <div className="rank-neighbor">
                <div className="rank-neighbor-label">▲ Bir üstünüzdeki üniversite</div>
                <div className="rank-neighbor-name">{prevUniv.name}</div>
                <div className="rank-neighbor-score">{prevUniv.score.toLocaleString()} puan — {prevUniv.rank}. sıra</div>
              </div>
            )}
            {nextUniv && (
              <div className="rank-neighbor">
                <div className="rank-neighbor-label">▼ Bir altınızdaki üniversite</div>
                <div className="rank-neighbor-name">{nextUniv.name}</div>
                <div className="rank-neighbor-score">{nextUniv.score.toLocaleString()} puan — {nextUniv.rank}. sıra</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SummaryView;