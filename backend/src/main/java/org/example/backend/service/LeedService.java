package org.example.backend.service;

import org.example.backend.entity.LeedEntity;
import org.example.backend.repository.LeedRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LeedService {

    @Autowired
    private LeedRepository leedRepository;

    // ✅ LEED verilerini hesaplayıp veritabanına kaydeder
    public LeedEntity calculateAndSave(LeedEntity leed) {

        int integrativeScore = calculateIntegrativeScore(leed);
        int locationScore = calculateLocationScore(leed);
        int siteScore = calculateSiteScore(leed);
        int waterScore = calculateWaterScore(leed);
        int energyScore = calculateEnergyScore(leed);
        int materialScore = calculateMaterialScore(leed);
        int indoorScore = calculateIndoorScore(leed);
        int innovationScore = calculateInnovationScore(leed);
        int regionalScore = calculateRegionalScore(leed);

        leed.setIntegrativeScore(integrativeScore);
        leed.setLocationScore(locationScore);
        leed.setSiteScore(siteScore);
        leed.setWaterScore(waterScore);
        leed.setEnergyScore(energyScore);
        leed.setMaterialScore(materialScore);
        leed.setIndoorScore(indoorScore);
        leed.setInnovationScore(innovationScore);
        leed.setRegionalScore(regionalScore);

        int total = integrativeScore + locationScore + siteScore + waterScore
                + energyScore + materialScore + indoorScore + innovationScore + regionalScore;

        leed.setTotalScore(total);

        String level;
        if (total >= 80) { level = "Platinum";}

        else if (total >= 60) { level = "Gold";}

        else if (total >= 50) { level = "Silver";}

        else if (total >= 40) { level = "Certified";}

        else { level = "No Certificate";}

        leed.setLeedLevel(level);

        return leedRepository.save(leed);
    }

    // ✅ Kullanıcının belirli test verisini getirir
    public LeedEntity getLeedByUserIdAndTestNumber(Long userId, Integer testNumber) {
        return leedRepository.findByUserIdAndTestNumber(userId, testNumber);
    }

    // ✅ Kullanıcının son yaptığı testin testNumber'ını döner
    public int getLatestTestNumber(Long userId) {
        LeedEntity last = leedRepository.findTopByUserIdOrderByTestNumberDesc(userId);
        return last == null ? 0 : last.getTestNumber();
    }

    // ✅ testNumber otomatik artan şekilde hesaplama ve kayıt
    public LeedEntity calculateAndSaveWithTestNumber(LeedEntity leedEntity) {
        Long userId = leedEntity.getUserId();

        int latestTest = getLatestTestNumber(userId);
        int nextTest = latestTest + 1;
        leedEntity.setTestNumber(nextTest);

        return calculateAndSave(leedEntity);
    }

    // ✅ userId ve testNumber'a göre veri getirme
    public LeedEntity getByUserIdAndTestNumber(Long userId, Integer testNumber) {
        return leedRepository.findByUserIdAndTestNumber(userId, testNumber);
    }

    // ------------------ PUANLAMA FONKSİYONLARI ------------------ //

    // 🔄 Integrative Process (Max: 1)
    private int calculateIntegrativeScore(LeedEntity leed) {
        return leed.isIntegrativeDesignProcess() ? 1 : 0;
    }

    // 🌿 Location and Transportation (Max: 16)
    private int calculateLocationScore(LeedEntity leed) {
        int score = 0;

        // Access to Quality Transit
        int distance = leed.getDistanceToPublicTransport();
        if (distance > 0 && distance <= 400) {
            score += 6;
        } else if (distance > 0 && distance <= 800) {
            score += 3;
        }

        // Bicycle Facilities
        if (leed.isHasBicycleFacilities()) {
            score += 4;
        }

        // Reduced Parking Footprint
        int reduction = leed.getParkingCapacityReductionPercent();
        if (reduction >= 30) {
            score += 3;
        } else if (reduction >= 15) {
            score += 1;
        }

        // Green Vehicles / EV infrastructure
        if (leed.isHasGreenVehicleInfrastructure()) {
            score += 3;
        }

        return Math.min(score, 16);
    }

    // 🌱 Sustainable Sites (Max: 10)
    private int calculateSiteScore(LeedEntity leed) {
        int score = 0;

        // Site Assessment
        if (leed.isHasSiteAssessment()) {
            score += 2;
        }

        // Rainwater Management
        if (leed.isHasRainwaterManagement()) {
            score += 3;
        }

        // Open Space / Habitat
        int greenArea = leed.getGreenAreaPercentage();
        if (greenArea >= 30) {
            score += 3;
        } else if (greenArea >= 15) {
            score += 1;
        }

        // Heat Island Reduction
        if (leed.isHasHeatIslandReduction()) {
            score += 2;
        }

        return Math.min(score, 10);
    }

    // 💧 Water Efficiency (Max: 11)
    private int calculateWaterScore(LeedEntity leed) {
        int score = 0;

        // Outdoor Water Use Reduction
        int outdoor = leed.getOutdoorWaterReductionPercent();
        if (outdoor >= 70) {
            score += 3;
        } else if (outdoor >= 50) {
            score += 2;
        } else if (outdoor >= 30) {
            score += 1;
        }

        // Indoor Water Use Reduction
        int indoor = leed.getIndoorWaterReductionPercent();
        if (indoor >= 50) {
            score += 7;
        } else if (indoor >= 45) {
            score += 6;
        } else if (indoor >= 40) {
            score += 5;
        } else if (indoor >= 35) {
            score += 4;
        } else if (indoor >= 30) {
            score += 3;
        } else if (indoor >= 25) {
            score += 2;
        } else if (indoor >= 20) {
            score += 1;
        }

        // Water Metering
        if (leed.isHasWaterMetering()) {
            score += 1;
        }

        return Math.min(score, 11);
    }

    // ⚡ Energy and Atmosphere (Max: 33)
    private int calculateEnergyScore(LeedEntity leed) {
        int score = 0;

        // Optimize Energy Performance
        int improvement = leed.getEnergyPerformanceImprovementPercent();
        if (improvement >= 40) {
            score += 18;
        } else if (improvement >= 35) {
            score += 16;
        } else if (improvement >= 30) {
            score += 14;
        } else if (improvement >= 24) {
            score += 10;
        } else if (improvement >= 18) {
            score += 6;
        } else if (improvement >= 12) {
            score += 3;
        } else if (improvement >= 6) {
            score += 1;
        }

        // Renewable Energy
        if (leed.isHasRenewableEnergy()) {
            score += 8;
        }

        // Efficient Lighting
        int lighting = leed.getEfficientLightingPercent();
        if (lighting >= 90) {
            score += 4;
        } else if (lighting >= 70) {
            score += 3;
        } else if (lighting >= 50) {
            score += 2;
        }

        // Enhanced Commissioning / Advanced monitoring yaklaşımı
        if (leed.isHasEnhancedCommissioning()) {
            score += 3;
        }

        return Math.min(score, 33);
    }

    // 🧱 Materials and Resources (Max: 13)
    private int calculateMaterialScore(LeedEntity leed) {
        int score = 0;

        // Recycled / responsibly sourced materials
        int recycled = leed.getRecycledMaterialPercent();
        if (recycled >= 30) {
            score += 6;
        } else if (recycled >= 20) {
            score += 4;
        } else if (recycled >= 10) {
            score += 2;
        }

        // Construction & demolition waste planning
        if (leed.isHasWasteManagementPlan()) {
            score += 4;
        }

        // EPD / FSC / certified materials
        if (leed.isHasEPDorCertifiedMaterials()) {
            score += 3;
        }

        return Math.min(score, 13);
    }

    // 🪟 Indoor Environmental Quality (Max: 16)
    private int calculateIndoorScore(LeedEntity leed) {
        int score = 0;

        // Daylight
        int daylight = leed.getDaylightAccessPercentage();
        if (daylight >= 75) {
            score += 6;
        } else if (daylight >= 55) {
            score += 4;
        } else if (daylight >= 35) {
            score += 2;
        }

        // Low-emitting materials
        if (leed.isUsesLowVOCMaterials()) {
            score += 6;
        }

        // Thermal comfort / IAQ strategy
        if (leed.isHasThermalComfortStrategy()) {
            score += 4;
        }

        return Math.min(score, 16);
    }

    // 💡 Innovation (Max: 6)
    private int calculateInnovationScore(LeedEntity leed) {
        int score = 0;

        if (leed.isHasGreenInnovation()) {
            score += 2;
        }
        if (leed.isEducationProgramAvailable()) {
            score += 1;
        }
        if (leed.isHasLeedAccreditedProfessional()) {
            score += 2;
        }
        if (leed.isHasSustainabilityReport()) {
            score += 1;
        }

        return Math.min(score, 6);
    }

    // 🌍 Regional Priority (Max: 4)
    private int calculateRegionalScore(LeedEntity leed) {
        int score = 0;

        if (leed.isAddressesLocalEnergyIssue()) {
            score += 2;
        }
        if (leed.isUsesDroughtResistantPlants()) {
            score += 1;
        }
        if (leed.isLocatedInHighPriorityZone()) {
            score += 1;
        }

        return Math.min(score, 4);
    }
    public List<LeedEntity> getAllByUserId(Long userId) {
        return leedRepository.findAllByUserIdOrderByTestNumberDesc(userId);
    }
}