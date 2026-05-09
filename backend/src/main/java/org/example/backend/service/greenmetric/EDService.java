package org.example.backend.service.greenmetric;

import org.example.backend.entity.greenmetric.EDEntity;
import org.springframework.stereotype.Service;

@Service
public class EDService {

    // Null gelen Integer için 0 döner
    private int getSafe(Integer val) {
        return val != null ? val : 0;
    }

    // Null gelen Double için 0.0 döner
    private double getSafeDouble(Double val) {
        return val != null ? val : 0.0;
    }

    // Null gelen String için boş string döner
    private String getSafeString(String val) {
        return val != null ? val : "";
    }

    // Ana hesaplama metodu – ED.1 ve ED.2 formüllü hesaplama, diğerleri doğrudan skor dönüşümü
    public void calculateDerivedFields(EDEntity entity) {
        // ED.1 (6.3) – Sürdürülebilirlik ders oranı
        double courseRatio = calculateCourseRatio(entity);
        entity.setCourseRatioScore(scoreCourseRatio(courseRatio));

        // ED.2 (6.6) – Araştırma fonu oranı
        double researchRatio = calculateResearchFundRatio(entity);
        entity.setResearchFundRatioScore(scoreResearchRatio(researchRatio));

        // ED.3 – ED.11 (kullanıcı seçimine göre skorlar)
        entity.setSustainabilityPublicationScore(scoreSelection5(entity.getSustainabilityPublicationScore(), 200));
        entity.setSustainabilityActivityScore(scoreSelection5(entity.getSustainabilityActivityScore(), 200));
        entity.setStudentActivityScore(scoreSelection5(entity.getStudentActivityScore(), 200));
        entity.setSustainabilityWebsiteScore(scoreSelection5(entity.getSustainabilityWebsiteScore(), 200));
        entity.setSustainabilityReportScore(scoreSelection5(entity.getSustainabilityReportScore(), 100));
        entity.setCulturalEventScore(scoreSelection5(entity.getCulturalEventScore(), 100));
        entity.setInternationalProgramScore(scoreSelection5(entity.getInternationalProgramScore(), 100));
        entity.setCommunityServiceScore(scoreSelection5(entity.getCommunityServiceScore(), 100));
        entity.setInitiativeScore(scoreSelection5(entity.getInitiativeScore(), 100));
    }

    // ED.1 – Ders oranı yüzdesel hesaplama
    private double calculateCourseRatio(EDEntity entity) {
        double sustainableCourses = getSafe(entity.getSustainabilityCourseCount());
        double totalCourses = getSafe(entity.getTotalCourseCount());
        if (totalCourses == 0) return 0;
        return (sustainableCourses / totalCourses) * 100;
    }

    // ED.2 – Araştırma oranı yüzdesel hesaplama
    private double calculateResearchFundRatio(EDEntity entity) {
        double sustainableFund = getSafeDouble(entity.getSustainabilityResearchFund());
        double totalFund = getSafeDouble(entity.getTotalResearchFund());
        if (totalFund == 0) return 0;
        return (sustainableFund / totalFund) * 100;
    }

    // ED.1 – Ders oranına göre puan (300 puan)
    private int scoreCourseRatio(double ratio) {
        if (ratio <= 1) return (int) (0.05 * 300);
        if (ratio <= 5) return (int) (0.25 * 300);
        if (ratio <= 10) return (int) (0.50 * 300);
        if (ratio <= 20) return (int) (0.75 * 300);
        return 300;
    }

    // ED.2 – Araştırma oranına göre puan (200 puan)
    private int scoreResearchRatio(double ratio) {
        if (ratio <= 1) return (int) (0.05 * 200);
        if (ratio <= 10) return (int) (0.25 * 200);
        if (ratio <= 20) return (int) (0.50 * 200);
        if (ratio <= 40) return (int) (0.75 * 200);
        return 200;
    }

    // ED.3 – ED.11: 1-5 arası seçime dayalı standart puanlama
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

    // Toplam kategori puanını hesapla ve ata
    public double calculateFinalCategoryScore(EDEntity entity) {
        double total = getSafe(entity.getCourseRatioScore())
                + getSafe(entity.getResearchFundRatioScore())
                + getSafe(entity.getSustainabilityPublicationScore())
                + getSafe(entity.getSustainabilityActivityScore())
                + getSafe(entity.getStudentActivityScore())
                + getSafe(entity.getSustainabilityWebsiteScore())
                + getSafe(entity.getSustainabilityReportScore())
                + getSafe(entity.getCulturalEventScore())
                + getSafe(entity.getInternationalProgramScore())
                + getSafe(entity.getCommunityServiceScore())
                + getSafe(entity.getInitiativeScore());

        entity.setFinalCategoryScore(total);
        return total;
    }
}
