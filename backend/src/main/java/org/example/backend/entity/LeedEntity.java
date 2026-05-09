package org.example.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class LeedEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private Integer testNumber;
    private LocalDateTime createdAt;

    // 🔄 Integrative Process (Max: 1)
    private boolean integrativeDesignProcess;
    private int integrativeScore;

    // 🌿 Location and Transportation (Max: 16)
    private int distanceToPublicTransport;          // metre
    private boolean hasBicycleFacilities;           // bicycle facilities
    private int parkingCapacityReductionPercent;    // %
    private boolean hasGreenVehicleInfrastructure;  // EV / green vehicle support
    private int locationScore;

    // 🌱 Sustainable Sites (Max: 10)
    private boolean hasSiteAssessment;              // site assessment
    private boolean hasRainwaterManagement;         // rainwater management
    private int greenAreaPercentage;                // open space / habitat %
    private boolean hasHeatIslandReduction;         // heat island reduction strategy
    private int siteScore;

    // 💧 Water Efficiency (Max: 11)
    private int outdoorWaterReductionPercent;       // outdoor water use reduction %
    private int indoorWaterReductionPercent;        // indoor water use reduction %
    private boolean hasWaterMetering;               // water metering
    private int waterScore;

    // ⚡ Energy and Atmosphere (Max: 33)
    private int energyPerformanceImprovementPercent; // optimize energy performance %
    private boolean hasRenewableEnergy;              // renewable energy
    private int efficientLightingPercent;            // efficient lighting %
    private boolean hasEnhancedCommissioning;        // enhanced commissioning / advanced monitoring yaklaşımı
    private int energyScore;

    // 🧱 Materials and Resources (Max: 13)
    private int recycledMaterialPercent;             // recycled / responsibly sourced content %
    private boolean hasWasteManagementPlan;          // construction-demolition waste plan
    private boolean hasEPDorCertifiedMaterials;      // EPD / FSC / certified materials mantığı
    private int materialScore;

    // 🪟 Indoor Environmental Quality (Max: 16)
    private int daylightAccessPercentage;            // daylight %
    private boolean usesLowVOCMaterials;             // low-emitting materials
    private boolean hasThermalComfortStrategy;       // thermal comfort / IAQ strategy
    private int indoorScore;

    // 💡 Innovation (Max: 6)
    private boolean hasGreenInnovation;              // innovation strategy
    private boolean educationProgramAvailable;       // sustainability education
    private boolean hasLeedAccreditedProfessional;   // LEED AP
    private boolean hasSustainabilityReport;         // report / documented strategy
    private int innovationScore;

    // 🌍 Regional Priority (Max: 4)
    private boolean addressesLocalEnergyIssue;
    private boolean usesDroughtResistantPlants;
    private boolean locatedInHighPriorityZone;
    private int regionalScore;

    // 🎯 General
    private int totalScore;
    private String leedLevel;

    // ---------- GETTER & SETTER ----------

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Integer getTestNumber() { return testNumber; }
    public void setTestNumber(Integer testNumber) { this.testNumber = testNumber; }

    @PrePersist
    protected void onCreate() { this.createdAt = LocalDateTime.now(); }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public boolean isIntegrativeDesignProcess() { return integrativeDesignProcess; }
    public void setIntegrativeDesignProcess(boolean integrativeDesignProcess) { this.integrativeDesignProcess = integrativeDesignProcess; }

    public int getIntegrativeScore() { return integrativeScore; }
    public void setIntegrativeScore(int integrativeScore) { this.integrativeScore = integrativeScore; }

    public int getDistanceToPublicTransport() { return distanceToPublicTransport; }
    public void setDistanceToPublicTransport(int distanceToPublicTransport) { this.distanceToPublicTransport = distanceToPublicTransport; }

    public boolean isHasBicycleFacilities() { return hasBicycleFacilities; }
    public void setHasBicycleFacilities(boolean hasBicycleFacilities) { this.hasBicycleFacilities = hasBicycleFacilities; }

    public int getParkingCapacityReductionPercent() { return parkingCapacityReductionPercent; }
    public void setParkingCapacityReductionPercent(int parkingCapacityReductionPercent) { this.parkingCapacityReductionPercent = parkingCapacityReductionPercent; }

    public boolean isHasGreenVehicleInfrastructure() { return hasGreenVehicleInfrastructure; }
    public void setHasGreenVehicleInfrastructure(boolean hasGreenVehicleInfrastructure) { this.hasGreenVehicleInfrastructure = hasGreenVehicleInfrastructure; }

    public int getLocationScore() { return locationScore; }
    public void setLocationScore(int locationScore) { this.locationScore = locationScore; }

    public boolean isHasSiteAssessment() { return hasSiteAssessment; }
    public void setHasSiteAssessment(boolean hasSiteAssessment) { this.hasSiteAssessment = hasSiteAssessment; }

    public boolean isHasRainwaterManagement() { return hasRainwaterManagement; }
    public void setHasRainwaterManagement(boolean hasRainwaterManagement) { this.hasRainwaterManagement = hasRainwaterManagement; }

    public int getGreenAreaPercentage() { return greenAreaPercentage; }
    public void setGreenAreaPercentage(int greenAreaPercentage) { this.greenAreaPercentage = greenAreaPercentage; }

    public boolean isHasHeatIslandReduction() { return hasHeatIslandReduction; }
    public void setHasHeatIslandReduction(boolean hasHeatIslandReduction) { this.hasHeatIslandReduction = hasHeatIslandReduction; }

    public int getSiteScore() { return siteScore; }
    public void setSiteScore(int siteScore) { this.siteScore = siteScore; }

    public int getOutdoorWaterReductionPercent() { return outdoorWaterReductionPercent; }
    public void setOutdoorWaterReductionPercent(int outdoorWaterReductionPercent) { this.outdoorWaterReductionPercent = outdoorWaterReductionPercent; }

    public int getIndoorWaterReductionPercent() { return indoorWaterReductionPercent; }
    public void setIndoorWaterReductionPercent(int indoorWaterReductionPercent) { this.indoorWaterReductionPercent = indoorWaterReductionPercent; }

    public boolean isHasWaterMetering() { return hasWaterMetering; }
    public void setHasWaterMetering(boolean hasWaterMetering) { this.hasWaterMetering = hasWaterMetering; }

    public int getWaterScore() { return waterScore; }
    public void setWaterScore(int waterScore) { this.waterScore = waterScore; }

    public int getEnergyPerformanceImprovementPercent() { return energyPerformanceImprovementPercent; }
    public void setEnergyPerformanceImprovementPercent(int energyPerformanceImprovementPercent) { this.energyPerformanceImprovementPercent = energyPerformanceImprovementPercent; }

    public boolean isHasRenewableEnergy() { return hasRenewableEnergy; }
    public void setHasRenewableEnergy(boolean hasRenewableEnergy) { this.hasRenewableEnergy = hasRenewableEnergy; }

    public int getEfficientLightingPercent() { return efficientLightingPercent; }
    public void setEfficientLightingPercent(int efficientLightingPercent) { this.efficientLightingPercent = efficientLightingPercent; }

    public boolean isHasEnhancedCommissioning() { return hasEnhancedCommissioning; }
    public void setHasEnhancedCommissioning(boolean hasEnhancedCommissioning) { this.hasEnhancedCommissioning = hasEnhancedCommissioning; }

    public int getEnergyScore() { return energyScore; }
    public void setEnergyScore(int energyScore) { this.energyScore = energyScore; }

    public int getRecycledMaterialPercent() { return recycledMaterialPercent; }
    public void setRecycledMaterialPercent(int recycledMaterialPercent) { this.recycledMaterialPercent = recycledMaterialPercent; }

    public boolean isHasWasteManagementPlan() { return hasWasteManagementPlan; }
    public void setHasWasteManagementPlan(boolean hasWasteManagementPlan) { this.hasWasteManagementPlan = hasWasteManagementPlan; }

    public boolean isHasEPDorCertifiedMaterials() { return hasEPDorCertifiedMaterials; }
    public void setHasEPDorCertifiedMaterials(boolean hasEPDorCertifiedMaterials) { this.hasEPDorCertifiedMaterials = hasEPDorCertifiedMaterials; }

    public int getMaterialScore() { return materialScore; }
    public void setMaterialScore(int materialScore) { this.materialScore = materialScore; }

    public int getDaylightAccessPercentage() { return daylightAccessPercentage; }
    public void setDaylightAccessPercentage(int daylightAccessPercentage) { this.daylightAccessPercentage = daylightAccessPercentage; }

    public boolean isUsesLowVOCMaterials() { return usesLowVOCMaterials; }
    public void setUsesLowVOCMaterials(boolean usesLowVOCMaterials) { this.usesLowVOCMaterials = usesLowVOCMaterials; }

    public boolean isHasThermalComfortStrategy() { return hasThermalComfortStrategy; }
    public void setHasThermalComfortStrategy(boolean hasThermalComfortStrategy) { this.hasThermalComfortStrategy = hasThermalComfortStrategy; }

    public int getIndoorScore() { return indoorScore; }
    public void setIndoorScore(int indoorScore) { this.indoorScore = indoorScore; }

    public boolean isHasGreenInnovation() { return hasGreenInnovation; }
    public void setHasGreenInnovation(boolean hasGreenInnovation) { this.hasGreenInnovation = hasGreenInnovation; }

    public boolean isEducationProgramAvailable() { return educationProgramAvailable; }
    public void setEducationProgramAvailable(boolean educationProgramAvailable) { this.educationProgramAvailable = educationProgramAvailable; }

    public boolean isHasLeedAccreditedProfessional() { return hasLeedAccreditedProfessional; }
    public void setHasLeedAccreditedProfessional(boolean hasLeedAccreditedProfessional) { this.hasLeedAccreditedProfessional = hasLeedAccreditedProfessional; }

    public boolean isHasSustainabilityReport() { return hasSustainabilityReport; }
    public void setHasSustainabilityReport(boolean hasSustainabilityReport) { this.hasSustainabilityReport = hasSustainabilityReport; }

    public int getInnovationScore() { return innovationScore; }
    public void setInnovationScore(int innovationScore) { this.innovationScore = innovationScore; }

    public boolean isAddressesLocalEnergyIssue() { return addressesLocalEnergyIssue; }
    public void setAddressesLocalEnergyIssue(boolean addressesLocalEnergyIssue) { this.addressesLocalEnergyIssue = addressesLocalEnergyIssue; }

    public boolean isUsesDroughtResistantPlants() { return usesDroughtResistantPlants; }
    public void setUsesDroughtResistantPlants(boolean usesDroughtResistantPlants) { this.usesDroughtResistantPlants = usesDroughtResistantPlants; }

    public boolean isLocatedInHighPriorityZone() { return locatedInHighPriorityZone; }
    public void setLocatedInHighPriorityZone(boolean locatedInHighPriorityZone) { this.locatedInHighPriorityZone = locatedInHighPriorityZone; }

    public int getRegionalScore() { return regionalScore; }
    public void setRegionalScore(int regionalScore) { this.regionalScore = regionalScore; }

    public int getTotalScore() { return totalScore; }
    public void setTotalScore(int totalScore) { this.totalScore = totalScore; }

    public String getLeedLevel() { return leedLevel; }
    public void setLeedLevel(String leedLevel) { this.leedLevel = leedLevel; }
}