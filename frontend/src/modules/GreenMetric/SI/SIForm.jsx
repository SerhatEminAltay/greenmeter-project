import React, { useState } from 'react';
import SI_QUESTIONS from './SIquestions';
import SIStep from './SIStep';
import api from '../../../services/api';

function SIForm({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [responseData, setResponseData] = useState(null);

  const question = SI_QUESTIONS[currentStep];

  const handleChange = (e) => {
    const key = question.key;
    const value = e.target.value;
    setFormData({ ...formData, [key]: value });
  };

  const handleNext = () => {
    if (currentStep < SI_QUESTIONS.length - 1) {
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
      const response = await api.post('/greenmetric/si/add', formData);
      setResponseData(response.data);
      setSubmitted(true);
      if (onComplete) onComplete(response.data.finalCategoryScore);
    } catch (error) {
      console.error('Gönderim hatası:', error);
    }
  };

  if (submitted) {
    return (
      <div className="SI-wrapper">
        <style>{`
          .SI-wrapper {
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
          <h3>Kurulum ve Altyapı (SI) Modülü Başarıyla Gönderildi</h3>
          <div className="score-counter">
            {String(Math.round(responseData?.finalCategoryScore ?? 0)).padStart(4, '0')} Puan
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Bu skor, kurulum ve altyapı alanındaki sürdürülebilirlik düzeyinizi temsil eder.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="SI-wrapper">
      <style>{`
        .SI-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          color: #1f2937;
        }

        .SI-title {
          font-size: 2rem;
          color: #059669;
          margin-bottom: 30px;
          text-align: center;
        }

        .SI-box {
          background-color: #f9fafb;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
        }

        .SI-navigation {
          display: flex;
          justify-content: space-between;
          margin-top: 20px;
        }

        .SI-btn {
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: bold;
          font-size: 1rem;
        }

        .SI-btn.back {
          background-color: #e5e7eb;
          color: #374151;
        }

        .SI-btn.next {
          background-color: #10b981;
          color: white;
        }

        .SI-btn.submit {
          background-color: #3b82f6;
          color: white;
        }
      `}</style>

      <h2 className="SI-title">Kurulum ve Altyapı (SI) Testi</h2>

      <div className="SI-box">
        <div className="mb-4 text-gray-700 text-center">
          <span className="font-semibold">
            Soru {currentStep + 1} / {SI_QUESTIONS.length}
          </span>
        </div>

        <SIStep
          stepNumber={currentStep + 1}
          question={question}
          type={question.type}
          options={question.options}
          value={formData}
          onChange={(updatedFields) =>
            setFormData((prev) => ({ ...prev, ...updatedFields }))
          }
        />

        <div className="SI-navigation">
          <button
            className="SI-btn back"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            Geri
          </button>

          {currentStep < SI_QUESTIONS.length - 1 ? (
            <button className="SI-btn next" onClick={handleNext}>
              Sonraki
            </button>
          ) : (
            <button className="SI-btn submit" onClick={handleSubmit}>
              Gönder
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default SIForm;
