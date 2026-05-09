import React, { useState } from 'react';
import TR_QUESTIONS from './TRquestions';
import TRStep from './TRStep';
import api from '../../../services/api';

function TRForm({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [responseData, setResponseData] = useState(null);

  const question = TR_QUESTIONS[currentStep];

  const handleNext = () => {
    if (currentStep < TR_QUESTIONS.length - 1) {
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
      const response = await api.post('/greenmetric/tr/add', formData);
      setResponseData(response.data);
      setSubmitted(true);
      if (onComplete) onComplete(response.data.finalCategoryScore);
    } catch (error) {
      console.error('Gönderim hatası:', error);
    }
  };

  if (submitted) {
    return (
      <div className="TR-wrapper">
        <style>{`
          .TR-wrapper {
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
          <h3>Ulaşım (TR) Modülü Başarıyla Gönderildi</h3>
          <div className="score-counter">
            {String(Math.round(responseData?.finalCategoryScore ?? 0)).padStart(4, '0')} Puan
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Bu skor, ulaşım sürdürülebilirliği alanındaki seviyenizi temsil eder.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="TR-wrapper">
      <style>{`
        .TR-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          color: #1f2937;
        }

        .TR-title {
          font-size: 2rem;
          color: #059669;
          margin-bottom: 30px;
          text-align: center;
        }

        .TR-box {
          background-color: #f9fafb;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
        }

        .TR-navigation {
          display: flex;
          justify-content: space-between;
          margin-top: 20px;
        }

        .TR-btn {
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: bold;
          font-size: 1rem;
        }

        .TR-btn.back {
          background-color: #e5e7eb;
          color: #374151;
        }

        .TR-btn.next {
          background-color: #10b981;
          color: white;
        }

        .TR-btn.submit {
          background-color: #3b82f6;
          color: white;
        }
      `}</style>

      <h2 className="TR-title">Ulaşım (TR) Testi</h2>

      <div className="TR-box">
        <div className="mb-4 text-gray-700 text-center">
          <span className="font-semibold">
            Soru {currentStep + 1} / {TR_QUESTIONS.length}
          </span>
        </div>

        <TRStep
          stepNumber={currentStep + 1}
          question={question}
          type={question.type}
          options={question.options}
          value={formData}
          onChange={(updatedFields) =>
            setFormData((prev) => ({ ...prev, ...updatedFields }))
          }
        />

        <div className="TR-navigation">
          <button
            className="TR-btn back"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            Geri
          </button>

          {currentStep < TR_QUESTIONS.length - 1 ? (
            <button className="TR-btn next" onClick={handleNext}>
              Sonraki
            </button>
          ) : (
            <button className="TR-btn submit" onClick={handleSubmit}>
              Gönder
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TRForm;
