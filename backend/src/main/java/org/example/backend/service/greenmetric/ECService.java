package org.example.backend.service.greenmetric;

import org.example.backend.entity.greenmetric.ECEntity;
import org.example.backend.entity.greenmetric.SIEntity;
import org.example.backend.repository.greenmetric.SIRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ECService {

    @Autowired
    private SIRepository siRepository;

    private int getSafe(Integer val) {
        return val != null ? val : 0;
    }

    private double getSafeDouble(Double val) {
        return val != null ? val : 0.0;
    }

    // Ana hesaplama metodu
    public void calculateDerivedFields(ECEntity entity) {
        // 🌿 1. Üretim alanları normalize edilir
        normalizeProductionFields(entity);

        // SI bilgileri alınır
        SIEntity si = siRepository.findByUserIdAndTestNumber(entity.getUserId(), entity.getTestNumber());// burada ileride findById(entity.getUserId()) yazacak çünkü kullanıcıya göre yapacağız.
        if (si == null) return;

        // EC.2 – Akıllı bina uygulama puanı
        double smartRatio = calculateSmartBuildingRatio(entity, si);
        entity.setSmartBuildingImplementationScore(SmartBuildingImplementation(smartRatio));

        // EC.4 – Elektrik kullanımı kişi başına
        double elecPerCapita = calculateElectricityPerCapita(entity, si);
        entity.setElectricityUsagePerCapitaScore(scoreElectricityPerCapita(elecPerCapita));

        // EC.5 – Yenilenebilir enerji oranı
        double renewableRatio = calculateRenewableEnergyRatio(entity);
        entity.setRenewableEnergyRatioScore(scoreRenewableRatio(renewableRatio));

        // EC.8 – Toplam Karbon Ayak İzi
        double carbonFootprint = calculateCarbonFootprint(entity);
        entity.setCarbonFootprint(carbonFootprint);

        // EC.8 – Kişi başına Karbon Ayak İzi
        double footprintPerCapita = calculateCarbonPerCapita(carbonFootprint, si);
        entity.setCarbonFootprintPerCapitaScore(scoreCarbonPerCapita(footprintPerCapita));

        // EC.1, EC.3, EC.6, EC.7, EC.9, EC.10
        entity.setEfficientDeviceUsageScore(scoreEfficientDeviceUsage(entity.getEfficientDeviceUsageScore(), 200));
        entity.setRenewableEnergySourceCountScore(scoreSelection5(entity.getRenewableEnergySourceCountScore(), 300));
        entity.setGreenBuildingImplementationScore(scoreSelection5(entity.getGreenBuildingImplementationScore(), 200));
        entity.setEmissionReductionProgramScore(scoreSelection5(entity.getEmissionReductionProgramScore(), 200));
        entity.setInnovationProgramCountScore(scoreSelection5(entity.getInnovationProgramCountScore(), 100));
        entity.setClimateChangeProgramScore(scoreSelection5(entity.getClimateChangeProgramScore(), 100));
    }

    // 🌿 null gelen enerji üretim alanlarını 0.0 yap
    private void normalizeProductionFields(ECEntity entity) {
        entity.setBiodieselProduction(getSafeDouble(entity.getBiodieselProduction()));
        entity.setBiomassProduction(getSafeDouble(entity.getBiomassProduction()));
        entity.setSolarEnergyProduction(getSafeDouble(entity.getSolarEnergyProduction()));
        entity.setGeothermalProduction(getSafeDouble(entity.getGeothermalProduction()));
        entity.setWindEnergyProduction(getSafeDouble(entity.getWindEnergyProduction()));
        entity.setHydroelectricProduction(getSafeDouble(entity.getHydroelectricProduction()));
        entity.setCogenerationProduction(getSafeDouble(entity.getCogenerationProduction()));
    }

    public double calculateFinalCategoryScore(ECEntity entity) {
        double total = getSafe(entity.getEfficientDeviceUsageScore())
                + getSafe(entity.getSmartBuildingImplementationScore())
                + getSafe(entity.getRenewableEnergySourceCountScore())
                + getSafe(entity.getElectricityUsagePerCapitaScore())
                + getSafe(entity.getRenewableEnergyRatioScore())
                + getSafe(entity.getGreenBuildingImplementationScore())
                + getSafe(entity.getEmissionReductionProgramScore())
                + getSafe(entity.getCarbonFootprintPerCapitaScore())
                + getSafe(entity.getInnovationProgramCountScore())
                + getSafe(entity.getClimateChangeProgramScore());
        entity.setFinalCategoryScore(total);
        return total;
    }

    private double calculateSmartBuildingRatio(ECEntity ec, SIEntity si) {
        double smartArea = getSafeDouble(ec.getSmartBuildingArea());
        double totalBuilding = getSafeDouble(si.getTotalBuildingArea());
        if (totalBuilding == 0) return 0;
        return (smartArea / totalBuilding) * 100;
    }

    private double calculateElectricityPerCapita(ECEntity ec, SIEntity si) {
        double electricity = getSafeDouble(ec.getTotalElectricityUsage());
        int population = getSafe(si.getStudentCount()) + getSafe(si.getStaffCount());
        if (population == 0) return 0;
        return electricity / population;
    }

    private double calculateRenewableEnergyRatio(ECEntity ec) {
        double totalRenewableProduction = calculateTotalRenewableProduction(ec);
        ec.setRenewableEnergyProduction(totalRenewableProduction);
        double totalElectricity = getSafeDouble(ec.getTotalElectricityUsage());
        if (totalElectricity == 0) return 0;
        return (totalRenewableProduction / totalElectricity) * 100;
    }

    private double calculateTotalRenewableProduction(ECEntity ec) {
        return getSafeDouble(ec.getBiodieselProduction()) +
                getSafeDouble(ec.getBiomassProduction()) +
                getSafeDouble(ec.getSolarEnergyProduction()) +
                getSafeDouble(ec.getGeothermalProduction()) +
                getSafeDouble(ec.getWindEnergyProduction()) +
                getSafeDouble(ec.getHydroelectricProduction()) +
                getSafeDouble(ec.getCogenerationProduction());
    }

    private double calculateCarbonFootprint(ECEntity ec) {
        double electricityCO2 = (getSafeDouble(ec.getTotalElectricityUsage()) / 1000) * 0.84;
        double shuttleCO2 = getSafe(ec.getShuttleBusCount()) * getSafe(ec.getShuttleTripCountPerDay())
                * getSafeDouble(ec.getShuttleAverageDistanceKm()) * 240 / 100 * 0.01;
        double carCO2 = getSafe(ec.getCarCount()) * 2 * getSafeDouble(ec.getCarAverageDistanceKm())
                * 240 / 100 * 0.02;
        double bikeCO2 = getSafe(ec.getMotorbikeCount()) * 2 * getSafeDouble(ec.getMotorbikeAverageDistanceKm())
                * 240 / 100 * 0.01;
        return Math.round((electricityCO2 + shuttleCO2 + carCO2 + bikeCO2) * 100.0) / 100.0;
    }

    private double calculateCarbonPerCapita(double carbonFootprint, SIEntity si) {
        int population = getSafe(si.getStudentCount()) + getSafe(si.getStaffCount());
        if (population == 0) return 0;
        return Math.round((carbonFootprint / population) * 100.0) / 100.0;
    }

    private int scoreSelection5(Integer choice, int maxScore) {
        return switch (choice) {
            case 1 -> 0;
            case 2 -> (int) (0.25 * maxScore);
            case 3 -> (int) (0.50 * maxScore);
            case 4 -> (int) (0.75 * maxScore);
            case 5 -> maxScore;
            default -> 0;
        };
    }

    private int scoreEfficientDeviceUsage(Integer choice, int maxScore) {
        return switch (choice) {
            case 1 -> (int) (0.05 * maxScore);
            case 2 -> (int) (0.25 * maxScore);
            case 3 -> (int) (0.50 * maxScore);
            case 4 -> (int) (0.75 * maxScore);
            case 5 -> maxScore;
            default -> 0;
        };
    }

    private int SmartBuildingImplementation(double ratio) {
        if (ratio < 1) return (int) (0.05 * 300);
        if (ratio <= 25) return (int) (0.25 * 300);
        if (ratio <= 50) return (int) (0.50 * 300);
        if (ratio <= 75) return (int) (0.75 * 300);
        return 300;
    }

    private int scoreElectricityPerCapita(double value) {
        if (value >= 2424) return (int) (0.05 * 300);
        if (value > 1535) return (int) (0.25 * 300);
        if (value > 633) return (int) (0.50 * 300);
        if (value > 279) return (int) (0.75 * 300);
        return 300;
    }

    private int scoreRenewableRatio(double ratio) {
        if (ratio <= 0.5) return (int) (0.05 * 200);
        if (ratio <= 1) return (int) (0.25 * 200);
        if (ratio <= 2) return (int) (0.50 * 200);
        if (ratio <= 25) return (int) (0.75 * 200);
        return 200;
    }

    private int scoreCarbonPerCapita(double value) {
        if (value >= 2.05) return (int) (0.05 * 200);
        if (value > 1.11) return (int) (0.25 * 200);
        if (value > 0.42) return (int) (0.50 * 200);
        if (value > 0.10) return (int) (0.75 * 200);
        return 200;
    }
}
