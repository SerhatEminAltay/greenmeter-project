import React, { useState } from 'react';
import EC_QUESTIONS from './ECquestions';
import ECStep from './ECStep';
import api from '../../../services/api';

function ECForm({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [responseData, setResponseData] = useState(null);

  const question = EC_QUESTIONS[currentStep];

  const handleChange = (e) => {
    const key = question.key;
    const value = e.target.value;
    setFormData({ ...formData, [key]: value });
  };

  const handleNext = () => {
    if (currentStep < EC_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await api.post('/greenmetric/ec/add', formData);
      setResponseData(response.data);
      setSubmitted(true);
      if (onComplete) onComplete(response.data.finalCategoryScore);
    } catch (error) {
      console.error('Gönderim hatası:', error);
    }
  };

  if (submitted) {
    return (
      <div className="EC-wrapper">
        <style>{`
          .EC-wrapper {
            max-width: 900px;
            margin: 0 auto;
            padding: 60px 24px;
            font-family: 'Segoe UI', sans-serif;
            color: #1f2937;
          }

          .result-section {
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

          .score-counter {
            font-size: 2.5rem;
            font-family: 'Courier New', monospace;
            background: black;
            color: #10b981;
            padding: 10px 20px;
            border-radius: 8px;
            display: inline-block;
            letter-spacing: 2px;
          }
        `}</style>

        <div className="result-section">
          <h3>Enerji ve İklim Değişikliği (EC) Modülü Başarıyla Gönderildi</h3>
          <div className="score-counter">
            {String(Math.round(responseData?.finalCategoryScore ?? 0)).padStart(4, '0')} Puan
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Bu skor, enerji ve iklim değişikliği alanındaki sürdürülebilirlik düzeyinizi temsil eder.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="EC-wrapper">
      <style>{`
        .EC-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          color: #1f2937;
        }

        .EC-title {
          font-size: 2rem;
          color: #059669;
          margin-bottom: 30px;
          text-align: center;
        }

        .EC-box {
          background-color: #f9fafb;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
        }

        .EC-navigation {
          display: flex;
          justify-content: space-between;
          margin-top: 20px;
        }

        .EC-btn {
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: bold;
          font-size: 1rem;
        }

        .EC-btn.back {
          background-color: #e5e7eb;
          color: #374151;
        }

        .EC-btn.next {
          background-color: #10b981;
          color: white;
        }

        .EC-btn.submit {
          background-color: #3b82f6;
          color: white;
        }
      `}</style>

      <h2 className="EC-title">Enerji ve İklim Değişikliği (EC) Testi</h2>

      <div className="EC-box">
        <div className="mb-4 text-gray-700 text-center">
          <span className="font-semibold">
            Soru {currentStep + 1} / {EC_QUESTIONS.length}
          </span>
        </div>

        <ECStep
          stepNumber={currentStep + 1}
          question={question}
          type={question.type}
          options={question.options}
          value={formData}
          onChange={(updatedFields) =>
            setFormData((prev) => ({ ...prev, ...updatedFields }))
          }
        />

        <div className="EC-navigation">
          <button
            className="EC-btn back"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            Geri
          </button>

          {currentStep < EC_QUESTIONS.length - 1 ? (
            <button className="EC-btn next" onClick={handleNext}>
              Sonraki
            </button>
          ) : (
            <button className="EC-btn submit" onClick={handleSubmit}>
              Gönder
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ECForm;
