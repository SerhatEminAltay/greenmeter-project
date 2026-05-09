package org.example.backend.service.greenmetric;

import org.example.backend.entity.greenmetric.WSEntity;
import org.springframework.stereotype.Service;

@Service
public class WSService {

    // Güvenli değer dönüşümleri
    private int getSafe(Integer val) {
        return val != null ? val : 0;
    }

    private double getSafeDouble(Double val) {
        return val != null ? val : 0.0;
    }

    // Türev alanların hesaplandığı yer
    public void calculateDerivedFields(WSEntity entity) {

        // WS.1 ve WS.2 kullanıcı seçimi, skor hesapla
        entity.setThreeRProgramScore(scoreSelection5(entity.getThreeRProgramScore(), 300));

        entity.setPaperPlasticReductionScore(scoreSelection5(entity.getPaperPlasticReductionScore(), 300));

        // WS.3 - Organik Atık İşleme Oranı
        double organicRatio = calculateRatio(entity.getProcessedOrganicWaste(), entity.getTotalOrganicWaste());
        entity.setOrganicWasteTreatmentScore(scoreRatioToFiveScale(organicRatio, 300));

        // WS.4 - İnorganik Atık İşleme Oranı
        double inorganicRatio = calculateRatio(entity.getProcessedInorganicWaste(), entity.getTotalInorganicWaste());
        entity.setInorganicWasteTreatmentScore(scoreRatioToFiveScale(inorganicRatio, 300));

        // WS.5 - Zehirli Atık İşleme Oranı
        double toxicRatio = calculateRatio(entity.getProcessedToxicWaste(), entity.getTotalToxicWaste());
        entity.setToxicWasteTreatmentScore(scoreRatioToFiveScale(toxicRatio, 300));

        // WS.6 - Kanalizasyon arıtma skoru
        entity.setSewageTreatmentScore(scoreSelection5(entity.getSewageTreatmentScore(), 300));
    }

    // Nihai kategori puanı
    public double calculateFinalCategoryScore(WSEntity entity) {
        double total = getSafe(entity.getThreeRProgramScore())
                + getSafe(entity.getPaperPlasticReductionScore())
                + getSafe(entity.getOrganicWasteTreatmentScore())
                + getSafe(entity.getInorganicWasteTreatmentScore())
                + getSafe(entity.getToxicWasteTreatmentScore())
                + getSafe(entity.getSewageTreatmentScore());

        entity.setFinalCategoryScore(total);
        return total;
    }

    // Oran hesaplama (işlenen / toplam)
    private double calculateRatio(Double processed, Double total) {
        double p = getSafeDouble(processed);
        double t = getSafeDouble(total);
        if (t == 0) return 0;
        return (p / t) * 100;
    }

    // Oran -> 1-5 arası puan çevirme
    private int scoreRatioToFiveScale(double ratio, int maxScore) {
        if (ratio <= 1) return 0;
        if (ratio <= 35) return (int) (0.25 * maxScore);
        if (ratio <= 65) return (int) (0.50 * maxScore);
        if (ratio <= 85) return (int) (0.75 * maxScore);
        return maxScore;
    }

    // 1-5 arası kullanıcı seçimlerine göre puan
    private int scoreSelection5(Integer choice, int maxScore) {
        if (choice == null) return 0;
        return switch (choice) {
            case 1 -> 0;
            case 2 -> (int) (0.25 * maxScore);
            case 3 -> (int) (0.50 * maxScore);
            case 4 -> (int) (0.75 * maxScore);
            case 5 -> maxScore;
            default -> 0;
        };
    }

}
