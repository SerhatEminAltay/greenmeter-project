package org.example.backend.service.greenmetric;

import org.example.backend.entity.greenmetric.SIEntity;
import org.example.backend.repository.greenmetric.SIRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SIService {

    @Autowired
    private SIRepository siRepository;

    // 1.8 - Açık alanın toplam alana oranı (SI.1)
    public double calculateOpenAreaPercentage(SIEntity entity) {
        Double totalCampusArea = entity.getTotalCampusArea();  // 1.5
        Double groundFloorArea = entity.getGroundFloorArea();  // 1.6
        if (totalCampusArea == null || groundFloorArea == null || totalCampusArea == 0) return 0;
        double percentage = ((totalCampusArea - groundFloorArea) / totalCampusArea) * 100;
        return Math.round(percentage * 100.0) / 100.0;
    }
    // 1.9 - Orman bitki örtüsü oranı (SI.2)
    public double calculateForestAreaRatio(SIEntity entity) {
        Double forestAreaSize = entity.getForestAreaSize();
        Double totalCampusArea = entity.getTotalCampusArea();
        if (forestAreaSize == null || totalCampusArea == null || totalCampusArea == 0) return 0;
        double ratio = (forestAreaSize / totalCampusArea) * 100;
        return Math.round(ratio * 100.0) / 100.0;
    }

    // 1.10 - Ekili bitki örtüsü oranı (SI.3)
    public double calculatePlantedAreaRatio(SIEntity entity) {
        Double plantedAreaSize = entity.getPlantedAreaSize();
        Double totalCampusArea = entity.getTotalCampusArea();
        if (plantedAreaSize == null || totalCampusArea == null || totalCampusArea == 0) return 0;
        double ratio = (plantedAreaSize / totalCampusArea) * 100;
        return Math.round(ratio * 100.0) / 100.0;
    }

    // 1.11 - Su emilimi için alan oranı (SI.4)
    public double calculateWaterAbsorbAreaRatio(SIEntity entity) {
        Double absorbArea = entity.getWaterAbsorbAreaSize();
        Double totalCampusArea = entity.getTotalCampusArea();
        if (absorbArea == null || totalCampusArea == null || totalCampusArea == 0) return 0;
        double ratio = (absorbArea / totalCampusArea) * 100;
        return Math.round(ratio * 100.0) / 100.0;
    }

    // 1.15 - Kişi başına düşen açık alan (SI.5)
    public double calculateOpenAreaPerPerson(SIEntity entity) {
        Double totalCampusArea = entity.getTotalCampusArea();     // 1.5
        Double groundFloorArea = entity.getGroundFloorArea();     // 1.6
        Integer studentCount = entity.getStudentCount();          // 1.12
        Integer staffCount = entity.getStaffCount();              // 1.14

        if (totalCampusArea == null || groundFloorArea == null || studentCount == null || staffCount == null) return 0;
        int totalPeople = studentCount + staffCount;
        if (totalPeople == 0) return 0;

        double openArea = totalCampusArea - groundFloorArea;
        double result = openArea / totalPeople;
        return Math.round(result * 100.0) / 100.0;
    }

    // 1.18 - Sürdürülebilirlik bütçesinin toplam bütçeye oranı (SI.6)
    public double calculateSustainabilityBudgetRatio(SIEntity entity) {
        Double totalBudget = entity.getTotalBudget();                     // 1.16
        Double sustainabilityBudget = entity.getSustainabilityBudget();  // 1.17
        if (totalBudget == null || sustainabilityBudget == null || totalBudget == 0) return 0;
        double ratio = (sustainabilityBudget / totalBudget) * 100;
        return Math.round(ratio * 100.0) / 100.0;
    }

    // 1.19 - İşletilen bina oranı (SI.7)
    public double calculateMaintenanceRatio(SIEntity entity) {
        Double maintainedArea = entity.getmaintenanceArea();
        Double totalBuildingArea = entity.getTotalBuildingArea();  // 1.7
        if (maintainedArea == null || totalBuildingArea == null || totalBuildingArea == 0) return 0;
        double ratio = (maintainedArea / totalBuildingArea) * 100;
        return Math.round(ratio * 100.0) / 100.0;
    }

    public void calculateDerivedFields(SIEntity entity) {
        // SI.1
        double openAreaPercentage = calculateOpenAreaPercentage(entity);
        entity.setOpenAreaScore(scoreOpenAreaPercentage(openAreaPercentage));

        // SI.2
        double forestRatio = calculateForestAreaRatio(entity);
        entity.setForestAreaScore(scoreForestAreaRatio(forestRatio));

        // SI.3
        double plantedRatio = calculatePlantedAreaRatio(entity);
        entity.setPlantedAreaScore(scorePlantedAreaRatio(plantedRatio));

        // SI.4
        double absorbRatio = calculateWaterAbsorbAreaRatio(entity);
        entity.setWaterAbsorbAreaScore(scoreWaterAbsorbAreaRatio(absorbRatio));

        // SI.5
        double openAreaPerPerson = calculateOpenAreaPerPerson(entity);
        entity.setOpenAreaPerPersonScore(scoreOpenAreaPerPerson(openAreaPerPerson));

        // SI.6
        double sustainabilityRatio = calculateSustainabilityBudgetRatio(entity);
        entity.setSustainabilityBudgetRatioScore(scoreSustainabilityRatio(sustainabilityRatio));

        // SI.7
        double maintenanceRatio = calculateMaintenanceRatio(entity);
        entity.setMaintenanceRatioScore(scoreMaintenanceRatio(maintenanceRatio));

        // SI.8 - SI.12: Seçim puanlaması (1-5 arası değer girilecek)
        entity.setDisabilityFacilityScore(scoreSelection1(entity.getDisabilityFacilityScore()));
        entity.setSecurityFacilityScore(scoreSelection1(entity.getSecurityFacilityScore()));
        entity.setHealthFacilityScore(scoreSelection1(entity.getHealthFacilityScore()));
        entity.setGeneticConservationScore(scoreSelection1(entity.getGeneticConservationScore()));

        // Final kategori puanını hesapla
        calculateFinalCategoryScore(entity);
    }

    private int getSafe(Integer val) {
        return val != null ? val : 0;
    }

    public double calculateFinalCategoryScore(SIEntity entity) {
        double total = getSafe(entity.getOpenAreaScore()) +
                getSafe(entity.getForestAreaScore()) +
                getSafe(entity.getPlantedAreaScore()) +
                getSafe(entity.getWaterAbsorbAreaScore()) +
                getSafe(entity.getOpenAreaPerPersonScore()) +
                getSafe(entity.getSustainabilityBudgetRatioScore()) +
                getSafe(entity.getMaintenanceRatioScore()) +
                getSafe(entity.getDisabilityFacilityScore()) +
                getSafe(entity.getSecurityFacilityScore()) +
                getSafe(entity.getHealthFacilityScore()) +
                getSafe(entity.getGeneticConservationScore());

        double weightedScore = total;
        entity.setFinalCategoryScore(total);
        siRepository.save(entity);
        return total;
    }
    // SI.1
    private int scoreOpenAreaPercentage(double percentage) {
        if (percentage <= 1) return 10;
        if (percentage <= 80) return 50;
        if (percentage <= 90) return 100;
        if (percentage <= 95) return 150;
        return 200;
    }

    // SI.2
    public int scoreForestAreaRatio(double ratio) {
        if (ratio <= 2) return 5;
        if (ratio <= 9) return 25;
        if (ratio <= 22) return 50;
        if (ratio <= 35) return 75;
        return 100;
    }

    // SI.3
    public int scorePlantedAreaRatio(double ratio) {
        if (ratio <= 10) return 10;
        if (ratio <= 20) return 50;
        if (ratio <= 30) return 100;
        if (ratio <= 40) return 150;
        return 200;
    }

    // SI.4
    public int scoreWaterAbsorbAreaRatio(double ratio) {
        if (ratio <= 2) return 5;
        if (ratio <= 10) return 25;
        if (ratio <= 20) return 50;
        if (ratio <= 30) return 75;
        return 100;
    }

    // SI.5
    private int scoreOpenAreaPerPerson(double areaPerPerson) {
        if (areaPerPerson <= 10) return 10;
        if (areaPerPerson <= 20) return 50;
        if (areaPerPerson <= 40) return 100;
        if (areaPerPerson <= 70) return 150;
        return 200;
    }

    // SI.6
    private int scoreSustainabilityRatio(double ratio) {
        if (ratio <= 1) return 10;
        if (ratio <= 5) return 50;
        if (ratio <= 10) return 100;
        if (ratio <= 15) return 150;
        return 200;
    }

    // SI.7
    private int scoreMaintenanceRatio(double ratio) {
        if (ratio <= 25) return 5;
        if (ratio <= 50) return 25;
        if (ratio <= 75) return 50;
        if (ratio <= 99) return 75;
        return 100;
    }

    // 🎯 1-5 arasında gelen inputlara karşılık puan dönüşümü
    private int scoreSelection1(Integer choice) {
        return switch (choice) {
            case 1 -> 0;
            case 2 -> 25;
            case 3 -> 50;
            case 4 -> 75;
            case 5 -> 100;
            default -> 0;
        };
    }

    private int scoreSelection2(Integer choice) {
        return switch (choice) {
            case 1 -> 5;
            case 2 -> 25;
            case 3 -> 50;
            case 4 -> 75;
            case 5 -> 100;
            default -> 0;
        };
    }
}
