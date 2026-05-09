import React from 'react';
import MultiEnergyInput from './MultiEnergyInput';

function ECStep({ stepNumber, question, type, options, value, onChange }) {
  return (
    <div className="ec-step-box">
      <style>{`
        .ec-step-box {
          background-color: #ffffff;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.04);
          margin-bottom: 24px;
        }

        .ec-step-box h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 10px;
        }

        .ec-step-box p {
          color: #374151;
          font-size: 0.95rem;
          margin-bottom: 20px;
        }

        .ec-step-box select,
        .ec-step-box input {
          width: 100%;
          padding: 12px 20px;          /* ← sol/sağ 20px: metin kenardan uzak */
          box-sizing: border-box;      /* içerik taşmasın */
          font-size: 1rem;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          transition: border 0.2s ease-in-out;
        }

        .ec-step-box select:focus,
        .ec-step-box input:focus {
          outline: none;
          border-color: #10b981;
          box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
        }

        .ec-step-box .calculated-info {
          font-size: 0.9rem;
          font-style: italic;
          color: #6b7280;
          background-color: #f3f4f6;
          padding: 10px 14px;
          border-left: 4px solid #10b981;
          border-radius: 8px;
        }
      `}</style>

      <h3>{stepNumber}/22. {question.title}</h3>
      <p>{question.description}</p>

      {type === 'select' && options && (
        <select
          value={value[question.key] || ''}
          onChange={(e) => onChange({ [question.key]: Number(e.target.value) })}
        >
          <option value="">Seçiniz</option>
          {options.map((opt, index) => (
            <option key={index} value={index + 1}>
              {opt}
            </option>
          ))}
        </select>
      )}

      {type === 'number' && (
        <input
          type="number"
          value={value[question.key] || ''}
          onChange={(e) => onChange({ [question.key]: Number(e.target.value) })}
        />
      )}

      {type === 'multi-energy' && (
        <MultiEnergyInput
          question={question}
          value={value}
          onChange={onChange}
        />
      )}

      {type === 'calculated' && (
        <p className="calculated-info">
          Bu soru sistem tarafından otomatik olarak hesaplanacaktır.
        </p>
      )}
    </div>
  );
}

export default ECStep;
