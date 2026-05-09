import React, { useState } from 'react';
import api from '../../services/api';

function LeedCalculator() {
  const initialFormData = {
    integrativeDesignProcess: '',

    distanceToPublicTransport: '',
    hasBicycleFacilities: '',
    parkingCapacityReductionPercent: '',
    hasGreenVehicleInfrastructure: '',

    hasSiteAssessment: '',
    hasRainwaterManagement: '',
    greenAreaPercentage: '',
    hasHeatIslandReduction: '',

    outdoorWaterReductionPercent: '',
    indoorWaterReductionPercent: '',
    hasWaterMetering: '',

    energyPerformanceImprovementPercent: '',
    hasRenewableEnergy: '',
    efficientLightingPercent: '',
    hasEnhancedCommissioning: '',

    recycledMaterialPercent: '',
    hasWasteManagementPlan: '',
    hasEPDorCertifiedMaterials: '',

    daylightAccessPercentage: '',
    usesLowVOCMaterials: '',
    hasThermalComfortStrategy: '',

    hasGreenInnovation: '',
    educationProgramAvailable: '',
    hasLeedAccreditedProfessional: '',
    hasSustainabilityReport: '',

    addressesLocalEnergyIssue: '',
    usesDroughtResistantPlants: '',
    locatedInHighPriorityZone: ''
  };

  const [formData, setFormData] = useState(initialFormData);
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [result, setResult] = useState(null);

  const categories = [
    {
      title: 'Bütünleşik Tasarım Süreci',
      fields: [
        {
          type: 'select',
          name: 'integrativeDesignProcess',
          label:
            'Projede enerji, su ve çevresel etkilerin birlikte değerlendirildiği bütünleşik bir tasarım süreci uygulandı mı?',
          options: ['Evet', 'Hayır']
        }
      ]
    },
    {
      title: 'Lokasyon ve Ulaşım',
      fields: [
        {
          type: 'number',
          name: 'distanceToPublicTransport',
          label: 'Binaya en yakın toplu taşıma durağına yürüme mesafesi nedir? (metre)'
        },
        {
          type: 'select',
          name: 'hasBicycleFacilities',
          label: 'Projede bisiklet kullanımını destekleyen bisiklet park / ilgili altyapı mevcut mu?',
          options: ['Evet', 'Hayır']
        },
        {
          type: 'number',
          name: 'parkingCapacityReductionPercent',
          label: 'Otopark kapasitesinde geleneksel yaklaşıma göre ne kadar azaltım sağlandı? (%)'
        },
        {
          type: 'select',
          name: 'hasGreenVehicleInfrastructure',
          label: 'Elektrikli veya düşük emisyonlu araçlar için altyapı mevcut mu?',
          options: ['Evet', 'Hayır']
        }
      ]
    },
    {
      title: 'Sürdürülebilir Araziler',
      fields: [
        {
          type: 'select',
          name: 'hasSiteAssessment',
          label: 'Proje alanı için tasarım öncesi sürdürülebilirlik odaklı saha değerlendirmesi yapıldı mı?',
          options: ['Evet', 'Hayır']
        },
        {
          type: 'select',
          name: 'hasRainwaterManagement',
          label: 'Yağmur suyu yönetimi / tutma / yeniden kullanım sistemi mevcut mu?',
          options: ['Evet', 'Hayır']
        },
        {
          type: 'number',
          name: 'greenAreaPercentage',
          label: 'Toplam alan içinde açık/yeşil alan oranı nedir? (%)'
        },
        {
          type: 'select',
          name: 'hasHeatIslandReduction',
          label: 'Isı adası etkisini azaltmaya yönelik bir strateji uygulanıyor mu?',
          options: ['Evet', 'Hayır']
        }
      ]
    },
    {
      title: 'Su Verimliliği',
      fields: [
        {
          type: 'number',
          name: 'outdoorWaterReductionPercent',
          label: 'Peyzaj / dış mekân su kullanımında sağlanan azaltım oranı nedir? (%)'
        },
        {
          type: 'number',
          name: 'indoorWaterReductionPercent',
          label: 'İç mekân su kullanımında sağlanan azaltım oranı nedir? (%)'
        },
        {
          type: 'select',
          name: 'hasWaterMetering',
          label: 'Su kullanımı ölçülüyor ve izleniyor mu?',
          options: ['Evet', 'Hayır']
        }
      ]
    },
    {
      title: 'Enerji ve Atmosfer',
      fields: [
        {
          type: 'number',
          name: 'energyPerformanceImprovementPercent',
          label:
            'Bina, referans bir binaya göre enerji performansında yaklaşık ne kadar iyileşme sağlıyor? (%)'
        },
        {
          type: 'select',
          name: 'hasRenewableEnergy',
          label: 'Projede yenilenebilir enerji kullanımı mevcut mu?',
          options: ['Evet', 'Hayır']
        },
        {
          type: 'number',
          name: 'efficientLightingPercent',
          label: 'Enerji verimli aydınlatma sistemlerinin kullanım oranı nedir? (%)'
        },
        {
          type: 'select',
          name: 'hasEnhancedCommissioning',
          label: 'Gelişmiş devreye alma / izleme / sistem doğrulama yaklaşımı uygulanıyor mu?',
          options: ['Evet', 'Hayır']
        }
      ]
    },
    {
      title: 'Malzeme ve Kaynaklar',
      fields: [
        {
          type: 'number',
          name: 'recycledMaterialPercent',
          label: 'Geri dönüştürülmüş veya sorumlu kaynaklı malzeme oranı nedir? (%)'
        },
        {
          type: 'select',
          name: 'hasWasteManagementPlan',
          label: 'İnşaat / yıkım atıkları için atık yönetim planı var mı?',
          options: ['Evet', 'Hayır']
        },
        {
          type: 'select',
          name: 'hasEPDorCertifiedMaterials',
          label: 'EPD, FSC veya benzeri belgeli / sertifikalı malzemeler kullanılıyor mu?',
          options: ['Evet', 'Hayır']
        }
      ]
    },
    {
      title: 'İç Mekân Çevresel Kalitesi',
      fields: [
        {
          type: 'number',
          name: 'daylightAccessPercentage',
          label: 'Doğal gün ışığına erişebilen alan yüzdesi nedir? (%)'
        },
        {
          type: 'select',
          name: 'usesLowVOCMaterials',
          label: 'Düşük VOC / düşük emisyonlu malzemeler kullanılıyor mu?',
          options: ['Evet', 'Hayır']
        },
        {
          type: 'select',
          name: 'hasThermalComfortStrategy',
          label: 'Isıl konforu ve iç hava kalitesini destekleyen bir strateji uygulanıyor mu?',
          options: ['Evet', 'Hayır']
        }
      ]
    },
    {
      title: 'Yenilik',
      fields: [
        {
          type: 'select',
          name: 'hasGreenInnovation',
          label: 'Projede yenilikçi sürdürülebilirlik uygulamaları mevcut mu?',
          options: ['Evet', 'Hayır']
        },
        {
          type: 'select',
          name: 'educationProgramAvailable',
          label: 'Kullanıcılar / ziyaretçiler için sürdürülebilirlik eğitimi veya bilgilendirmesi sağlanıyor mu?',
          options: ['Evet', 'Hayır']
        },
        {
          type: 'select',
          name: 'hasLeedAccreditedProfessional',
          label: 'Projede LEED Accredited Professional (LEED AP) katkısı var mı?',
          options: ['Evet', 'Hayır']
        },
        {
          type: 'select',
          name: 'hasSustainabilityReport',
          label: 'Projeye ilişkin resmi sürdürülebilirlik raporu veya dokümantasyonu mevcut mu?',
          options: ['Evet', 'Hayır']
        }
      ]
    },
    {
      title: 'Bölgesel Öncelik',
      fields: [
        {
          type: 'select',
          name: 'addressesLocalEnergyIssue',
          label: 'Proje yerel çevresel / enerji sorunlarına yönelik çözüm içeriyor mu?',
          options: ['Evet', 'Hayır']
        },
        {
          type: 'select',
          name: 'usesDroughtResistantPlants',
          label: 'Kuraklığa dayanıklı bitkiler kullanıldı mı?',
          options: ['Evet', 'Hayır']
        },
        {
          type: 'select',
          name: 'locatedInHighPriorityZone',
          label: 'Proje öncelikli sürdürülebilirlik / yüksek öncelikli bölgede mi konumlanıyor?',
          options: ['Evet', 'Hayır']
        }
      ]
    }
  ];

  const currentCategory = categories[categoryIndex];
  const currentField = currentCategory.fields[questionIndex];

  const isLastQuestion =
    categoryIndex === categories.length - 1 &&
    questionIndex === currentCategory.fields.length - 1;

  const handleChange = (e) => {
    const { name, type, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'radio' ? value === 'Evet' : value
    }));
  };

  const handleNext = () => {
    if (questionIndex < currentCategory.fields.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    } else if (categoryIndex < categories.length - 1) {
      setCategoryIndex((prev) => prev + 1);
      setQuestionIndex(0);
    }
  };

  const handleBack = () => {
    if (questionIndex > 0) {
      setQuestionIndex((prev) => prev - 1);
    } else if (categoryIndex > 0) {
      const prevCategory = categories[categoryIndex - 1];
      setCategoryIndex((prev) => prev - 1);
      setQuestionIndex(prevCategory.fields.length - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        ...formData,
        distanceToPublicTransport: Number(formData.distanceToPublicTransport || 0),
        parkingCapacityReductionPercent: Number(formData.parkingCapacityReductionPercent || 0),
        greenAreaPercentage: Number(formData.greenAreaPercentage || 0),
        outdoorWaterReductionPercent: Number(formData.outdoorWaterReductionPercent || 0),
        indoorWaterReductionPercent: Number(formData.indoorWaterReductionPercent || 0),
        energyPerformanceImprovementPercent: Number(formData.energyPerformanceImprovementPercent || 0),
        efficientLightingPercent: Number(formData.efficientLightingPercent || 0),
        recycledMaterialPercent: Number(formData.recycledMaterialPercent || 0),
        daylightAccessPercentage: Number(formData.daylightAccessPercentage || 0)
      };

      const res = await api.post('/leed/add', payload);
      setResult(res.data);
      setFormData(initialFormData);
      setCategoryIndex(0);
      setQuestionIndex(0);
    } catch (error) {
      console.error('API Hatası:', error);
    }
  };

  return (
    <div className="leed-wrapper">
      <style>{`
        .leed-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: 60px 24px;
          font-family: 'Segoe UI', sans-serif;
          color: #1f2937;
        }

        .leed-box {
          background-color: #f9fafb;
          padding: 32px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
        }

        .leed-box h2 {
          font-size: 2rem;
          color: #059669;
          margin-bottom: 24px;
          text-align: center;
        }

        .leed-box h4 {
          font-size: 1.25rem;
          color: #065f46;
          margin-bottom: 10px;
        }

        .leed-box p {
          font-size: 1rem;
          margin-bottom: 20px;
        }

        .leed-box input,
        .leed-box select {
          width: 100%;
          padding: 12px 20px;          /* ← sol/sağ 20px: metin kenardan uzak */
          box-sizing: border-box;      /* içerik taşmasın */
          font-size: 1rem;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          margin-top: 6px;
        }

        .leed-buttons {
          display: flex;
          justify-content: space-between;
          margin-top: 32px;
        }

        .leed-buttons button {
          padding: 12px 28px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1rem;
        }

        .btn-back {
          background-color: #e5e7eb;
          color: #374151;
        }

        .btn-next {
          background-color: #10b981;
          color: white;
        }

        .btn-submit {
          background-color: #3b82f6;
          color: white;
        }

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

        .score-badge {
          font-size: 2.5rem;
          background: #10b981;
          color: white;
          font-family: 'Courier New', monospace;
          padding: 12px 24px;
          border-radius: 10px;
          display: inline-block;
          margin-bottom: 12px;
        }

        .result-section p {
          font-size: 1rem;
          margin-top: 8px;
        }

        .radio-button-group {
          display: flex;
          gap: 16px;
          margin-top: 12px;
        }

        .radio-button {
          border: 2px solid #d1d5db;
          border-radius: 9999px;
          padding: 10px 22px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease-in-out;
          background-color: #f3f4f6;
          color: #374151;
          font-size: 1rem;
          user-select: none;
        }

        .radio-button input {
          display: none;
        }

        .radio-button.selected {
          background-color: #10b981;
          color: white;
          border-color: #059669;
        }

        .disclaimer {
          margin-top: 18px;
          font-size: 0.95rem;
          color: #4b5563;
          line-height: 1.6;
        }

      `}</style>

      <div className="leed-box">
        <h2>LEED Ön Değerlendirme Hesaplama</h2>
        <form className="space-y-4">
          <h4>{currentCategory.title}</h4>
          <p>{`${questionIndex + 1}/${currentCategory.fields.length} - ${currentField.label}`}</p>

          {currentField.type === 'select' ? (
            <div className="radio-button-group">
              {currentField.options.map((opt, i) => {
                const selected = formData[currentField.name] === (opt === 'Evet');
                return (
                  <label
                    key={i}
                    className={`radio-button ${selected ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name={currentField.name}
                      value={opt}
                      checked={selected}
                      onChange={handleChange}
                    />
                    {opt}
                  </label>
                );
              })}
            </div>
          ) : (
            <input
              type={currentField.type}
              name={currentField.name}
              placeholder={currentField.label}
              value={formData[currentField.name]}
              onChange={handleChange}
            />
          )}

          <div className="leed-buttons">
            <button
              type="button"
              onClick={handleBack}
              disabled={categoryIndex === 0 && questionIndex === 0}
              className="btn-back"
            >
              Geri
            </button>

            {isLastQuestion ? (
              <button
                type="button"
                onClick={handleSubmit}
                className="btn-submit"
              >
                Hesapla
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="btn-next"
              >
                İleri
              </button>
            )}
          </div>
        </form>
      </div>

      {result && (
        <div className="result-section">
          <h3>Hesaplama Sonucu</h3>
          <div className="score-badge">{result.totalScore} Puan</div>

          <p>
            LEED Seviyesi:{' '}
            <strong>
              {result.leedLevel === 'Platinum'
                ? 'Platin'
                : result.leedLevel === 'Gold'
                ? 'Altın'
                : result.leedLevel === 'Silver'
                ? 'Gümüş'
                : result.leedLevel === 'Certified'
                ? 'Sertifikalı'
                : 'Sertifika Alınamadı'}
            </strong>
          </p>

          <p className="disclaimer">
            Bu araç, LEED v4.1 BD+C prensiplerine dayalı sadeleştirilmiş bir ön değerlendirme modelidir.
            Resmi LEED sertifikasyonunun yerine geçmez ve yalnızca bilgilendirme amacı taşır.
          </p>
        </div>
      )}
    </div>
  );
}

export default LeedCalculator;
