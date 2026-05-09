import React, { useState } from 'react';
import api from '../../services/api';

function SustainabilityTest() {
  const questions = [
    "Geri dönüşüm alışkanlığınız ne düzeyde?",
    "Enerji tasarruflu cihazlar kullanıyor musunuz?",
    "Toplu taşıma kullanım sıklığınız nedir?",
    "Plastik poşet yerine bez çanta kullanıyor musunuz?",
    "Musluğu açık bırakmaktan kaçınıyor musunuz?",
    "Sürdürülebilir ürünleri tercih ediyor musunuz?",
    "Elektronik atıkları geri dönüşüme veriyor musunuz?",
    "Yenilenebilir enerji kaynakları hakkında bilgi sahibi misiniz?",
    "Karbon ayak izinizi azaltmak için adım atıyor musunuz?",
    "Organik ürün tüketme sıklığınız nedir?",
    "İklim değişikliği hakkında ne kadar bilinçlisiniz?",
    "Çevreyle ilgili kampanyalara katılır mısınız?",
    "Elektrikli veya hibrit araç kullanmayı düşünür müsünüz?",
    "Atık su yönetimi hakkında bilginiz var mı?",
    "Çevreye zarar vermeyen temizlik ürünleri kullanır mısınız?"
  ];

  const initialFormData = Object.fromEntries(
    questions.map((_, i) => [`q${i + 1}`, ""])
  );

  const [formData, setFormData] = useState(initialFormData);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const updated = { ...formData };
    updated[`q${questionIndex + 1}`] = parseInt(e.target.value);
    setFormData(updated);
  };

  const handleNext = () => {
    if (questionIndex < questions.length - 1) setQuestionIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    if (questionIndex > 0) setQuestionIndex((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    try {
      const res = await api.post("/sustainability/add", formData);
      setResult(res.data);
      setFormData(initialFormData);
      setQuestionIndex(0);
    } catch (error) {
      console.error("API Hatası:", error);
    }
  };

  return (
    <div className="sustain-wrapper">
      <style>{`
        .sustain-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          color: #1f2937;
        }

        .test-box {
          background-color: #f9fafb;
          padding: 32px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
        }

        .test-box h2 {
          font-size: 2rem;
          color: #059669;
          margin-bottom: 24px;
          text-align: center;
        }

        .question-text {
          font-size: 1.1rem;
          margin-bottom: 16px;
          font-weight: 500;
        }

        .options {
          display: flex;
          flex-direction: column; /* 💡 Değiştirildi */
          gap: 16px;
          margin-top: 16px;
        }

        .options label {
          background: #e0f2f1;
          padding: 12px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .options input[type="radio"] {
          display: none; /* 💡 Görünür kalsın */
          accent-color: #10b981;
          
        }

        .options input[type="radio"]:checked + label {
          background: #10b981;
          color: white;
          font-weight: bold;
        }

        .nav-buttons {
          display: flex;
          justify-content: space-between;
          margin-top: 32px;
        }

        .nav-buttons button {
          padding: 12px 28px;
          font-size: 1rem;
          border-radius: 8px;
          font-weight: 600;
        }

        .btn-back {
          background: #e5e7eb;
          color: #374151;
        }

        .btn-next {
          background: #10b981;
          color: white;
        }

        .btn-submit {
          background: #3b82f6;
          color: white;
        }

        .result-box {
          margin-top: 40px;
          background: #f0fdf4;
          padding: 40px;
          border-radius: 16px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
          text-align: center;
        }

        .result-box h3 {
          font-size: 1.5rem;
          color: #065f46;
          margin-bottom: 16px;
        }

        .score-label {
          font-size: 2.2rem;
          font-family: 'Courier New', monospace;
          background: #10b981;
          color: white;
          padding: 10px 20px;
          border-radius: 10px;
          display: inline-block;
          margin-bottom: 12px;
        }
      `}</style>

      <div className="test-box">
        <h2>Sürdürülebilirlik Testi</h2>
        <p className="question-text">{`${questionIndex + 1}/${questions.length} - ${questions[questionIndex]}`}</p>

        <div className="options">
          {[1, 2, 3, 4, 5].map((opt) => (
            <div key={opt}>
              <input
                type="radio"
                id={`opt-${opt}`}
                name={`q${questionIndex + 1}`}
                value={opt}
                checked={formData[`q${questionIndex + 1}`] === opt}
                onChange={handleChange}
              />
              <label htmlFor={`opt-${opt}`}>{opt}</label>
            </div>
          ))}
        </div>

        <div className="nav-buttons">
          <button onClick={handleBack} disabled={questionIndex === 0} className="btn-back">Geri</button>
          {questionIndex === questions.length - 1 ? (
            <button onClick={handleSubmit} className="btn-submit">Gönder</button>
          ) : (
            <button onClick={handleNext} className="btn-next">İleri</button>
          )}
        </div>
      </div>

      {result && (
        <div className="result-box">
          <h3>Test Sonucu</h3>
          <div className="score-label">{result.totalScore} / 75</div>
          <p><strong>Geri Bildirim:</strong> {result.feedbackMessage}</p>
        </div>
      )}
    </div>
  );
}

export default SustainabilityTest;
