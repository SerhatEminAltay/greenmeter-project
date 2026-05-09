package org.example.backend.service.greenmetric;

import org.example.backend.entity.greenmetric.WREntity;
import org.springframework.stereotype.Service;

@Service
public class WRService {

    private int getSafe(Integer val) {
        return val != null ? val : 0;
    }

    // Ana hesaplama fonksiyonu
    public void calculateDerivedFields(WREntity entity) {
        // WR.1
        entity.setWaterConservationProgramScore(scoreSelection5(entity.getWaterConservationProgramScore(), 200));

        // WR.2
        entity.setWaterRecyclingProgramScore(scoreSelection5(entity.getWaterRecyclingProgramScore(), 200));

        // WR.3
        entity.setWaterEfficientDeviceUsageScore(scoreSelection5(entity.getWaterEfficientDeviceUsageScore(), 200));

        // WR.4
        entity.setTreatedWaterUsageScore(scoreSelection5(entity.getTreatedWaterUsageScore(), 200));

        // WR.5 (özel puanlama yöntemi)
        entity.setWaterPollutionControlScore(scoreSelectionWR5(entity.getWaterPollutionControlScore(), 200));

        // WR.6 puanlanmadığı için hiçbir şey yapılmaz
    }

    // Toplam kategori puanı
    public double calculateFinalCategoryScore(WREntity entity) {
        double total = getSafe(entity.getWaterConservationProgramScore())
                + getSafe(entity.getWaterRecyclingProgramScore())
                + getSafe(entity.getWaterEfficientDeviceUsageScore())
                + getSafe(entity.getTreatedWaterUsageScore())
                + getSafe(entity.getWaterPollutionControlScore());

        entity.setFinalCategoryScore(total);
        return total;
    }

    // Genel 1-5 puan dönüşümü (standart)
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

    // WR.5 için özel puan dönüşümü
    private int scoreSelectionWR5(Integer choice, int maxScore) {
        if (choice == null) return 0;
        return switch (choice) {
            case 1 -> (int) (0.05 * maxScore);
            case 2 -> (int) (0.25 * maxScore);
            case 3 -> (int) (0.50 * maxScore);
            case 4 -> (int) (0.75 * maxScore);
            case 5 -> maxScore;
            default -> 0;
        };
    }
}
