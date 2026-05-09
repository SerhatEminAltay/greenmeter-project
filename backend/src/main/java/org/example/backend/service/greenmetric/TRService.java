package org.example.backend.service.greenmetric;

import org.example.backend.entity.greenmetric.SIEntity;
import org.example.backend.entity.greenmetric.TREntity;
import org.example.backend.repository.greenmetric.SIRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class TRService {

    @Autowired
    private SIRepository siRepository;

    private int getSafe(Integer val) {
        return val != null ? val : 0;
    }

    private double getSafeDouble(Double val) {
        return val != null ? val : 0.0;
    }

    public void calculateDerivedFields(TREntity entity) {
        // SI verisini userId + testNumber ile al
        SIEntity si = siRepository.findByUserIdAndTestNumber(entity.getUserId(), entity.getTestNumber());
        if (si == null) return;

        // TR.1 – Emisyonlu araç oranı
        int vehicleSum = getSafe(entity.getUniversityVehicleCount())
                + getSafe(entity.getDailyIncomingVehicleCount())
                + getSafe(entity.getDailyIncomingMotorbikeCount());

        int totalPopulation = getSafe(si.getStudentCount()) + getSafe(si.getStaffCount());
        double ratio = totalPopulation == 0 ? 0 : (double) vehicleSum / totalPopulation;
        entity.setTotalVehiclePerCapitaScore(scoreVehicleRatio(ratio));

        // TR.4 – ZEV / nüfus oranı
        int zevCount = getSafe(entity.getAvgZEVCount());
        double zevRatio = totalPopulation == 0 ? 0 : (double) zevCount / totalPopulation;
        entity.setZevPerCapitaScore(scoreZEVRatio(zevRatio));

        // TR.5 – Park alanı / kampüs alanı oranı
        double parkingArea = getSafeDouble(entity.getTotalParkingArea());
        double campusArea = getSafeDouble(si.getTotalCampusArea());
        double parkingRatio = campusArea == 0 ? 0 : (parkingArea / campusArea) * 100;
        entity.setParkingAreaRatioScore(scoreParkingRatio(parkingRatio));

        // Kullanıcı seçimli skorlar
        entity.setShuttleServiceLevelScore(scoreSelection5(entity.getShuttleServiceLevelScore(), 300));
        entity.setZevSupportScore(scoreSelection5(entity.getZevSupportScore(), 200));
        entity.setParkingReductionProgramScore(scoreSelection5(entity.getParkingReductionProgramScore(), 200));
        entity.setPrivateVehicleReductionInitiativesScore(scoreSelection5(entity.getPrivateVehicleReductionInitiativesScore(), 200));
        entity.setPedestrianPathSupportScore(scoreSelection5(entity.getPedestrianPathSupportScore(), 300));
    }

    public double calculateFinalCategoryScore(TREntity entity) {
        double total = getSafe(entity.getTotalVehiclePerCapitaScore())
                + getSafe(entity.getShuttleServiceLevelScore())
                + getSafe(entity.getZevSupportScore())
                + getSafe(entity.getZevPerCapitaScore())
                + getSafe(entity.getParkingAreaRatioScore())
                + getSafe(entity.getParkingReductionProgramScore())
                + getSafe(entity.getPrivateVehicleReductionInitiativesScore())
                + getSafe(entity.getPedestrianPathSupportScore());

        entity.setFinalCategoryScore(total);
        return total;
    }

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

    private int scoreVehicleRatio(double ratio) {
        if (ratio >= 1) return 0;
        if (ratio > 0.5) return (int) (0.25 * 200);
        if (ratio > 0.125) return (int) (0.50 * 200);
        if (ratio > 0.045) return (int) (0.75 * 200);
        return 200;
    }

    private int scoreZEVRatio(double ratio) {
        if (ratio <= 0.002) return (int) (0.05 * 200);
        if (ratio <= 0.004) return (int) (0.25 * 200);
        if (ratio <= 0.008) return (int) (0.50 * 200);
        if (ratio <= 0.02) return (int) (0.75 * 200);
        return 200;
    }

    private int scoreParkingRatio(double ratio) {
        if (ratio > 11) return 0;
        if (ratio > 7) return (int) (0.25 * 200);
        if (ratio > 4) return (int) (0.50 * 200);
        if (ratio > 1) return (int) (0.75 * 200);
        return 200;
    }
}
