import React, { useState } from 'react';
import WS_QUESTIONS from './WSquestions';
import WSStep from './WSStep';
import api from '../../../services/api';

function WSForm({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [responseData, setResponseData] = useState(null);

  const question = WS_QUESTIONS[currentStep];

  const handleChange = (e) => {
    const key = question.key;
    const value = e.target.value;
    setFormData({ ...formData, [key]: value });
  };

  const handleNext = () => {
    if (currentStep < WS_QUESTIONS.length - 1) {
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
      const response = await api.post('/greenmetric/ws/add', formData);
      setResponseData(response.data);
      setSubmitted(true);
      if (onComplete) onComplete(response.data.finalCategoryScore);
    } catch (error) {
      console.error('Gönderim hatası:', error);
    }
  };

  if (submitted) {
    return (
      <div className="WS-wrapper">
        <style>{`
          .WS-wrapper {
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
          <h3>Atık Yönetimi (WS) Modülü Başarıyla Gönderildi</h3>
          <div className="score-counter">
            {String(Math.round(responseData?.finalCategoryScore ?? 0)).padStart(4, '0')} Puan
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Bu skor, atık yönetimi alanındaki sürdürülebilirlik düzeyinizi temsil eder.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="WS-wrapper">
      <style>{`
        .WS-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          color: #1f2937;
        }

        .WS-title {
          font-size: 2rem;
          color: #059669;
          margin-bottom: 30px;
          text-align: center;
        }

        .WS-box {
          background-color: #f9fafb;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
        }

        .WS-navigation {
          display: flex;
          justify-content: space-between;
          margin-top: 20px;
        }

        .WS-btn {
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: bold;
          font-size: 1rem;
        }

        .WS-btn.back {
          background-color: #e5e7eb;
          color: #374151;
        }

        .WS-btn.next {
          background-color: #10b981;
          color: white;
        }

        .WS-btn.submit {
          background-color: #3b82f6;
          color: white;
        }
      `}</style>

      <h2 className="WS-title">Atık Yönetimi (WS) Testi</h2>

      <div className="WS-box">
        <div className="mb-4 text-gray-700 text-center">
          <span className="font-semibold">
            Soru {currentStep + 1} / {WS_QUESTIONS.length}
          </span>
        </div>

        <WSStep
          stepNumber={currentStep + 1}
          question={question}
          type={question.type}
          options={question.options?.map((opt, idx) => ({ label: opt, value: idx + 1 }))}
          value={formData[question.key] || ''}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              [question.key]: e.target.value,
            }))
          }
        />

        <div className="WS-navigation">
          <button
            className="WS-btn back"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            Geri
          </button>

          {currentStep < WS_QUESTIONS.length - 1 ? (
            <button className="WS-btn next" onClick={handleNext}>
              Sonraki
            </button>
          ) : (
            <button className="WS-btn submit" onClick={handleSubmit}>
              Gönder
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default WSForm;
