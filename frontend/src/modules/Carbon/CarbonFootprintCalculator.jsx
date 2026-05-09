import React, { useState } from 'react';
import api from '../../services/api';

function CarbonFootprintCalculator() {

  const [calcType, setCalcType] = useState(null); // null | "bireysel" | "kurumsal"

  const initialIndividual = {
    electricity: '',
    gas: '',
    transportType: '',
    transport: '',
    flightKmPerYear: '',
    redMeatKgPerWeek: '',
    householdWasteKgPerWeek: '',
  };

  const initialCorporate = {
    facilityNaturalGasM3: '',
    companyCarPetrolLiters: '',
    companyCarDieselLiters: '',
    facilityElectricityKwh: '',
    employeeCount: '',
    employeeCommuteKmPerYear: '',
    businessFlightKmPerYear: '',
    corporateWasteKgPerYear: '',
  };

  const [formData, setFormData] = useState({});
  const [result, setResult] = useState(null);

  const handleTypeSelect = (type) => {
    setCalcType(type);
    setFormData(type === 'bireysel' ? { ...initialIndividual } : { ...initialCorporate });
    setResult(null);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        calculationType: calcType,
        ...Object.fromEntries(
          Object.entries(formData).map(([k, v]) => {
            const n = Number(v);
            return [k, v === '' || isNaN(n) ? v : n];
          })
        )
      };
      const response = await api.post('/carbon/add', payload);
      setResult(response.data);
    } catch (error) {
      console.error('Hata:', error);
    }
  };

  const handleReset = () => {
    setCalcType(null);
    setFormData({});
    setResult(null);
  };

  const getEquivalents = (totalKg) => {
    const ratio = totalKg / 1000;
    return {
      car:  (ratio * 4280).toFixed(0),
      bulb: (ratio * 10).toFixed(1),
      ice:  (ratio * 3).toFixed(2)
    };
  };

  const levelColor = {
    'Düşük':      '#10b981',
    'Orta':       '#f59e0b',
    'Yüksek':     '#ef4444',
    'Çok Yüksek': '#7f1d1d'
  };

  return (
    <div className="carbon-wrapper">
      <style>{`
        .carbon-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          color: #1f2937;
        }

        .carbon-title {
          font-size: 2rem;
          color: #059669;
          margin-bottom: 30px;
          text-align: center;
        }

        /* ── Tür Seçim Ekranı ── */
        .type-select-wrapper {
          background-color: #f9fafb;
          padding: 40px 30px;
          border-radius: 12px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
          text-align: center;
        }

        .type-select-wrapper p {
          font-size: 1.1rem;
          color: #4b5563;
          margin-bottom: 24px;
        }

        .type-select-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
        }

        .type-btn {
          padding: 18px 44px;
          border-radius: 10px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          border: 2px solid #10b981;
          background: white;
          color: #065f46;
          transition: all 0.2s;
        }

        .type-btn:hover {
          background: #10b981;
          color: white;
        }

        /* ── Form ── */
        .carbon-form {
          display: grid;
          gap: 20px;
          background-color: #f9fafb;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
        }

        .carbon-form label {
          font-weight: 600;
          margin-bottom: 6px;
          display: block;
        }

        .hint-text {
          font-size: 0.85rem;
          color: #6b7280;
          margin-top: 4px;
        }

        .carbon-form input,
        .carbon-form select {
          width: 100%;
          padding: 12px;
          font-size: 1rem;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          box-sizing: border-box;
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
        }

        .carbon-form button[type="submit"] {
          padding: 14px 28px;
          background: #10b981;
          color: white;
          font-weight: bold;
          font-size: 1rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          margin-top: 10px;
        }

        .carbon-form button[type="submit"]:hover {
          background: #059669;
        }

        .scope-section-title {
          font-size: 1rem;
          font-weight: 700;
          color: #065f46;
          background: #d1fae5;
          padding: 8px 14px;
          border-radius: 8px;
          margin-top: 8px;
        }

        .back-link {
          display: inline-block;
          margin-bottom: 20px;
          font-size: 0.95rem;
          color: #059669;
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
          text-decoration: underline;
        }

        /* ── Sonuç ── */
        .result-section {
          margin-top: 50px;
          background-color: #f0fdf4;
          padding: 40px;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
        }

        .result-section h3 {
          font-size: 1.6rem;
          color: #065f46;
          margin-bottom: 20px;
        }

        .co2-counter {
          font-size: 3rem;
          font-family: 'Courier New', monospace;
          color: white;
          padding: 10px 20px;
          border-radius: 8px;
          display: inline-block;
          margin-bottom: 10px;
          letter-spacing: 2px;
        }

        .emission-level {
          font-size: 1.1rem;
          margin-top: 8px;
          margin-bottom: 24px;
        }

        .breakdown-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 12px;
          margin-bottom: 24px;
          text-align: left;
        }

        .breakdown-card {
          background: white;
          border-radius: 10px;
          padding: 14px 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }

        .breakdown-card .card-label {
          font-size: 0.8rem;
          color: #6b7280;
        }

        .breakdown-card .card-value {
          font-size: 1.05rem;
          font-weight: 700;
          color: #065f46;
        }

        .compare-row {
          font-size: 0.9rem;
          color: #374151;
          background: #ecfdf5;
          border-radius: 8px;
          padding: 12px 16px;
          text-align: left;
          margin-bottom: 24px;
        }

        .co2-equivalent {
          margin-top: 10px;
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
          gap: 20px;
        }

        .co2-box {
          text-align: center;
        }

        .co2-box img {
          width: 80px;
          height: 80px;
          margin-bottom: 8px;
        }

        .disclaimer {
          margin-top: 20px;
          font-size: 0.85rem;
          color: #4b5563;
          line-height: 1.6;
          text-align: left;
        }

        .btn-reset {
          margin-top: 24px;
          padding: 12px 28px;
          background: #6b7280;
          color: white;
          font-weight: 600;
          font-size: 1rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        .btn-reset:hover {
          background: #4b5563;
        }
      `}</style>

      <h2 className="carbon-title">Karbon Ayak İzi Hesaplama</h2>

      {/* ── Tür Seçimi ── */}
      {!calcType && (
        <div className="type-select-wrapper">
          <p>Hesaplama türünü seçin:</p>
          <div className="type-select-buttons">
            <button className="type-btn" onClick={() => handleTypeSelect('bireysel')}>
              👤 Bireysel
            </button>
            <button className="type-btn" onClick={() => handleTypeSelect('kurumsal')}>
              🏢 Kurumsal
            </button>
          </div>
        </div>
      )}

      {/* ── BİREYSEL FORM ── */}
      {calcType === 'bireysel' && !result && (
        <>
          <button className="back-link" onClick={handleReset}>← Tür seçimine dön</button>
          <form onSubmit={handleSubmit} className="carbon-form">

            <div>
              <label>Aylık Elektrik Tüketimi (kWh/ay)</label>
              <input type="number" min="0" name="electricity"
                value={formData.electricity} onChange={handleChange} required />
              <p className="hint-text">💡 Elektrik faturanızdaki "tüketim" satırı. Türkiye hane ortalaması ~250 kWh/ay.</p>
            </div>

            <div>
              <label>Aylık Doğalgaz Tüketimi (m³/ay)</label>
              <input type="number" min="0" name="gas"
                value={formData.gas} onChange={handleChange} />
              <p className="hint-text">💡 Doğalgaz faturanızdaki "sarf" miktarı. Kış ayları ~50-100 m³/ay olabilir.</p>
            </div>

            <div>
              <label>Ulaşım Türü</label>
              <select name="transportType" value={formData.transportType} onChange={handleChange}>
                <option value="">Seçiniz</option>
                <option value="benzin">Benzinli Araç</option>
                <option value="dizel">Dizel Araç</option>
                <option value="elektrik">Elektrikli Araç</option>
                <option value="toplu_tasima">Toplu Taşıma</option>
                <option value="yok">Araç Kullanmıyorum</option>
              </select>
            </div>

            <div>
              <label>Aylık Ulaşım Mesafesi (km/ay)</label>
              <input type="number" min="0" name="transport"
                value={formData.transport} onChange={handleChange} />
              <p className="hint-text">💡 Toplu taşıma kullananlar da günlük mesafeye göre tahmini girebilir.</p>
            </div>

            <div>
              <label>Yıllık Uçuş Mesafesi (km/yıl)</label>
              <input type="number" min="0" name="flightKmPerYear"
                value={formData.flightKmPerYear} onChange={handleChange} />
              <p className="hint-text">💡 İstanbul–Ankara ~350 km, İstanbul–Berlin ~1.800 km. Gidiş-dönüş için 2 ile çarpın. Uçmuyorsanız 0 girin.</p>
            </div>

            <div>
              <label>Haftalık Kırmızı Et Tüketimi (kg/hafta)</label>
              <input type="number" min="0" step="0.1" name="redMeatKgPerWeek"
                value={formData.redMeatKgPerWeek} onChange={handleChange} />
              <p className="hint-text">💡 Ortalama bir porsiyon ~0,15 kg. Haftada 3 porsiyon ≈ 0,45 kg.</p>
            </div>

            <div>
              <label>Haftalık Evsel Atık Miktarı (kg/hafta)</label>
              <input type="number" min="0" step="0.1" name="householdWasteKgPerWeek"
                value={formData.householdWasteKgPerWeek} onChange={handleChange} />
              <p className="hint-text">💡 Türkiye ortalaması kişi başı ~5 kg/hafta.</p>
            </div>

            <button type="submit">Hesapla</button>
          </form>
        </>
      )}

      {/* ── KURUMSAL FORM ── */}
      {calcType === 'kurumsal' && !result && (
        <>
          <button className="back-link" onClick={handleReset}>← Tür seçimine dön</button>
          <form onSubmit={handleSubmit} className="carbon-form">

            {/* Scope 1 */}
            <div className="scope-section-title">Scope 1 — Doğrudan Emisyonlar</div>

            <div>
              <label>Yıllık Tesis Doğalgaz Tüketimi (m³/yıl)</label>
              <input type="number" min="0" name="facilityNaturalGasM3"
                value={formData.facilityNaturalGasM3} onChange={handleChange} />
              <p className="hint-text">💡 Isınma, üretim vb. için kullanılan doğalgaz. Tüm fatura toplamları.</p>
            </div>

            <div>
              <label>Şirket Araçları — Yıllık Benzin Tüketimi (litre/yıl)</label>
              <input type="number" min="0" name="companyCarPetrolLiters"
                value={formData.companyCarPetrolLiters} onChange={handleChange} />
              <p className="hint-text">💡 Benzinli şirket aracı yoksa 0 girin.</p>
            </div>

            <div>
              <label>Şirket Araçları — Yıllık Dizel Tüketimi (litre/yıl)</label>
              <input type="number" min="0" name="companyCarDieselLiters"
                value={formData.companyCarDieselLiters} onChange={handleChange} />
              <p className="hint-text">💡 Dizel şirket aracı yoksa 0 girin.</p>
            </div>

            {/* Scope 2 */}
            <div className="scope-section-title">Scope 2 — Satın Alınan Enerji</div>

            <div>
              <label>Yıllık Tesis Elektrik Tüketimi (kWh/yıl)</label>
              <input type="number" min="0" name="facilityElectricityKwh"
                value={formData.facilityElectricityKwh} onChange={handleChange} required />
              <p className="hint-text">💡 Tüm binaların yıllık elektrik faturalarını toplayın.</p>
            </div>

            {/* Scope 3 */}
            <div className="scope-section-title">Scope 3 — Dolaylı Emisyonlar</div>

            <div>
              <label>Toplam Çalışan Sayısı</label>
              <input type="number" min="0" name="employeeCount"
                value={formData.employeeCount} onChange={handleChange} />
            </div>

            <div>
              <label>Çalışan Başına Yıllık İş-Ev Ulaşım Mesafesi (km/çalışan/yıl)</label>
              <input type="number" min="0" name="employeeCommuteKmPerYear"
                value={formData.employeeCommuteKmPerYear} onChange={handleChange} />
              <p className="hint-text">💡 Örnek: Günlük 20 km × 2 (gidiş-dönüş) × 220 iş günü = 8.800 km/çalışan/yıl</p>
            </div>

            <div>
              <label>Kurumun Toplam Yıllık İş Seyahati Uçuş Mesafesi (km/yıl)</label>
              <input type="number" min="0" name="businessFlightKmPerYear"
                value={formData.businessFlightKmPerYear} onChange={handleChange} />
              <p className="hint-text">💡 Tüm çalışanların tüm iş uçuşlarının toplam mesafesi.</p>
            </div>

            <div>
              <label>Yıllık Kurumsal Atık Miktarı (kg/yıl)</label>
              <input type="number" min="0" name="corporateWasteKgPerYear"
                value={formData.corporateWasteKgPerYear} onChange={handleChange} />
              <p className="hint-text">💡 Ofis veya tesis atığı. Atık yönetim raporundan alabilirsiniz.</p>
            </div>

            <button type="submit">Hesapla</button>
          </form>
        </>
      )}

      {/* ── SONUÇ EKRANI ── */}
      {result && (
        <div className="result-section">
          <h3>
            {result.calculationType === 'bireysel'
              ? 'Yıllık Bireysel Karbon Ayak İziniz'
              : 'Yıllık Kurumsal Karbon Ayak İziniz'}
          </h3>

          <div
            className="co2-counter"
            style={{ background: levelColor[result.emissionLevel] || '#10b981' }}
          >
            {result.totalEmissionTCo2e} tCO₂e / yıl
          </div>

          <p className="emission-level">
            Emisyon Seviyesi:{' '}
            <strong style={{ color: levelColor[result.emissionLevel] }}>
              {result.emissionLevel}
            </strong>
          </p>

          {/* Kırılım kartları */}
          <div className="breakdown-grid">
            {result.calculationType === 'bireysel' ? (
              <>
                <BreakdownCard label="⚡ Elektrik"  value={result.electricityEmission} />
                <BreakdownCard label="🔥 Doğalgaz"  value={result.gasEmission} />
                <BreakdownCard label="🚗 Ulaşım"    value={result.transportEmission} />
                <BreakdownCard label="✈️ Uçuş"      value={result.flightEmission} />
                <BreakdownCard label="🥩 Beslenme"  value={result.dietEmission} />
                <BreakdownCard label="🗑️ Atık"      value={result.wasteEmission} />
              </>
            ) : (
              <>
                <BreakdownCard label="Scope 1 — Doğrudan" value={result.scope1Emission} />
                <BreakdownCard label="Scope 2 — Enerji"   value={result.scope2Emission} />
                <BreakdownCard label="Scope 3 — Dolaylı"  value={result.scope3Emission} />
              </>
            )}
          </div>

          {/* Kıyaslama + eşdeğerler — sadece bireysel */}
          {result.calculationType === 'bireysel' && (() => {
            const eq = getEquivalents(result.totalEmissions);
            return (
              <>
                <div className="compare-row">
                  📊 <strong>Kıyaslama:</strong> Türkiye kişi başı ortalama ~6 tCO₂e/yıl (IEA, 2023)
                  — Küresel ortalama ~4,7 tCO₂e/yıl (IPCC AR6, 2022)
                </div>

                <p style={{ fontSize: '0.9rem', color: '#4b5563' }}>
                  ** AB İklim Yasası kapsamında 2030'a kadar emisyonların %55 azaltılması hedeflenmektedir.
                </p>

                <div className="co2-equivalent">
                  <div className="co2-box">
                    <img src="/img/car.png" alt="Araç" />
                    <div>{eq.car} km Araba Kullanımı</div>
                  </div>
                  <div className="co2-box">
                    <img src="/img/lightbulb.png" alt="Ampul" />
                    <div>{eq.bulb} yıl Ampul Kullanımı</div>
                  </div>
                  <div className="co2-box">
                    <img src="/img/iceberg.png" alt="Buzul" />
                    <div>{eq.ice} m³ Buzul Erimesi</div>
                  </div>
                </div>
              </>
            );
          })()}

          <p className="disclaimer">
            Bu hesaplama, <strong>GHG Protocol</strong> metodolojisine dayanan sadeleştirilmiş bir
            ön değerlendirme modelidir. Emisyon faktörleri <strong>IEA (2023)</strong>,{' '}
            <strong>IPCC AR6 (2022)</strong> ve <strong>DEFRA (2023)</strong> kaynaklarından
            alınmıştır. Resmi karbon envanteri raporlamasının yerini tutmaz; yalnızca
            bilgilendirme amaçlıdır.
          </p>

          <button className="btn-reset" onClick={handleReset}>
            Yeni Hesaplama Yap
          </button>
        </div>
      )}
    </div>
  );
}

function BreakdownCard({ label, value }) {
  return (
    <div className="breakdown-card">
      <div className="card-label">{label}</div>
      <div className="card-value">{value} kgCO₂e</div>
    </div>
  );
}

export default CarbonFootprintCalculator;