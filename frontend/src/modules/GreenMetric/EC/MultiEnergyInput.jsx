import React from 'react';

const sources = [
  { key: 'biodieselProduction', label: 'Biyodizel (kWh)' },
  { key: 'biomassProduction', label: 'Temiz biyokütle (kWh)' },
  { key: 'solarEnergyProduction', label: 'Güneş enerjisi (kWh)' },
  { key: 'geothermalProduction', label: 'Jeotermal (kWh)' },
  { key: 'windEnergyProduction', label: 'Rüzgar gücü (kWh)' },
  { key: 'hydroelectricProduction', label: 'Hidroelektrik (kWh)' },
  { key: 'cogenerationProduction', label: 'Isı ve Gücü Birleştirme (kWh)' },
];

function MultiEnergyInput({ question, value, onChange }) {
  const handleChange = (key, val) => {
    const updated = { ...value, [key]: Number(val) || 0 };
    onChange(updated);
  };

  return (
    <div className="si-step-box">
      <style>{`
        .si-step-box {
          background-color: #f9fafb;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
          margin-bottom: 24px;
        }

        .si-step-box h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 10px;
        }

        .si-step-box p {
          color: #374151;
          font-size: 0.95rem;
          margin-bottom: 20px;
        }

        .si-step-box select,
        .si-step-box input {
          width: 100%;
          padding: 12px;
          font-size: 1rem;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          transition: border 0.2s ease-in-out;
        }

        .si-step-box select:focus,
        .si-step-box input:focus {
          outline: none;
          border-color: #10b981;
          box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
        }

        .si-step-box .calculated-info {
          font-size: 0.9rem;
          font-style: italic;
          color: #6b7280;
          background-color: #f3f4f6;
          padding: 10px 14px;
          border-left: 4px solid #10b981;
          border-radius: 8px;
        }
      `}</style>

      <p className="mb-2 font-semibold">{question.title}</p>
      <p className="mb-4 whitespace-pre-line text-gray-700">{question.description}</p>

      {sources.map(({ key, label }) => (
        <div key={key} className="mb-3">
          <label className="block text-sm font-medium mb-1">{label}</label>
          <input
            type="number"
            value={value[key] || ''}
            onChange={(e) => handleChange(key, e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>
      ))}
    </div>
  );
}

export default MultiEnergyInput;
