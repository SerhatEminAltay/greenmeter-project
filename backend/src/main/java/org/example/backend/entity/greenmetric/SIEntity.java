package org.example.backend.entity.greenmetric;

import jakarta.persistence.*;

@Entity
public class SIEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private Integer testNumber; // eklenecek alan

    // 1.1 - 1.4
    private Integer institutionType;
    private Integer climate;
    private Integer campusCount;
    private Integer campusSetting;

    // 1.5 - 1.7
    private Double totalCampusArea;
    private Double groundFloorArea;
    private Double totalBuildingArea;

    // 1.8 - 1.11 (puanlı sorular, bazıları hesaplanacak)
    private Integer openAreaScore;
    private Double forestAreaSize;             // 1.9 için metrekare veri
    private Integer forestAreaScore;
    private Double plantedAreaSize;            // 1.10 için metrekare veri
    private Integer plantedAreaScore;
    private Double waterAbsorbAreaSize;        // 1.11 için metrekare veri
    private Integer waterAbsorbAreaScore;

    // 1.12 - 1.14
    private Integer studentCount;
    private Integer onlineStudentCount;
    private Integer staffCount;

    // 1.15 - 1.18 (bazıları formüllü)
    private Integer openAreaPerPersonScore;
    private Double totalBudget;
    private Double sustainabilityBudget;
    private Integer sustainabilityBudgetRatioScore;

    // 1.19 - 1.24
    private Double maintenanceArea;
    private Integer maintenanceRatioScore;
    private Integer disabilityFacilityScore;
    private Integer securityFacilityScore;
    private Integer healthFacilityScore;
    private Integer geneticConservationScore;
    private Integer ictIntegrationScore;

    private Double finalCategoryScore;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Integer getTestNumber() { return testNumber; }
    public void setTestNumber(Integer testNumber) { this.testNumber = testNumber; }

    public Integer getInstitutionType() { return institutionType; }
    public void setInstitutionType(Integer institutionType) { this.institutionType = institutionType; }

    public Integer getClimate() { return climate; }
    public void setClimate(Integer climate) { this.climate = climate; }

    public Integer getCampusCount() { return campusCount; }
    public void setCampusCount(Integer campusCount) { this.campusCount = campusCount; }

    public Integer getCampusSetting() { return campusSetting; }
    public void setCampusSetting(Integer campusSetting) { this.campusSetting = campusSetting; }

    public Double getTotalCampusArea() { return totalCampusArea; }
    public void setTotalCampusArea(Double totalCampusArea) { this.totalCampusArea = totalCampusArea; }

    public Double getGroundFloorArea() { return groundFloorArea; }
    public void setGroundFloorArea(Double groundFloorArea) { this.groundFloorArea = groundFloorArea; }

    public Double getTotalBuildingArea() { return totalBuildingArea; }
    public void setTotalBuildingArea(Double totalBuildingArea) { this.totalBuildingArea = totalBuildingArea; }

    public Integer getOpenAreaScore() { return openAreaScore; }
    public void setOpenAreaScore(Integer openAreaScore) { this.openAreaScore = openAreaScore; }

    public Double getForestAreaSize() { return forestAreaSize; }
    public void setForestAreaSize(Double forestAreaSize) { this.forestAreaSize = forestAreaSize; }

    public Integer getForestAreaScore() { return forestAreaScore; }
    public void setForestAreaScore(Integer forestAreaScore) { this.forestAreaScore = forestAreaScore; }

    public Double getPlantedAreaSize() { return plantedAreaSize; }
    public void setPlantedAreaSize(Double plantedAreaSize) { this.plantedAreaSize = plantedAreaSize; }

    public Integer getPlantedAreaScore() { return plantedAreaScore; }
    public void setPlantedAreaScore(Integer plantedAreaScore) { this.plantedAreaScore = plantedAreaScore; }

    public Double getWaterAbsorbAreaSize() { return waterAbsorbAreaSize; }
    public void setWaterAbsorbAreaSize(Double waterAbsorbAreaSize) { this.waterAbsorbAreaSize = waterAbsorbAreaSize; }

    public Integer getWaterAbsorbAreaScore() { return waterAbsorbAreaScore; }
    public void setWaterAbsorbAreaScore(Integer waterAbsorbAreaScore) { this.waterAbsorbAreaScore = waterAbsorbAreaScore; }

    public Integer getStudentCount() { return studentCount; }
    public void setStudentCount(Integer studentCount) { this.studentCount = studentCount; }

    public Integer getOnlineStudentCount() { return onlineStudentCount; }
    public void setOnlineStudentCount(Integer onlineStudentCount) { this.onlineStudentCount = onlineStudentCount; }

    public Integer getStaffCount() { return staffCount; }
    public void setStaffCount(Integer staffCount) { this.staffCount = staffCount; }

    public Integer getOpenAreaPerPersonScore() { return openAreaPerPersonScore; }
    public void setOpenAreaPerPersonScore(Integer openAreaPerPersonScore) { this.openAreaPerPersonScore = openAreaPerPersonScore; }

    public Double getTotalBudget() { return totalBudget; }
    public void setTotalBudget(Double totalBudget) { this.totalBudget = totalBudget; }

    public Double getSustainabilityBudget() { return sustainabilityBudget; }
    public void setSustainabilityBudget(Double sustainabilityBudget) { this.sustainabilityBudget = sustainabilityBudget; }

    public Integer getSustainabilityBudgetRatioScore() { return sustainabilityBudgetRatioScore; }
    public void setSustainabilityBudgetRatioScore(Integer sustainabilityBudgetRatioScore) { this.sustainabilityBudgetRatioScore = sustainabilityBudgetRatioScore; }

    public Double getmaintenanceArea() { return maintenanceArea; }
    public void setmaintenanceArea(Double maintenanceArea) { this.maintenanceArea = maintenanceArea; }

    public Integer getMaintenanceRatioScore() { return maintenanceRatioScore; }
    public void setMaintenanceRatioScore(Integer maintenanceRatioScore) { this.maintenanceRatioScore = maintenanceRatioScore; }

    public Integer getDisabilityFacilityScore() { return disabilityFacilityScore; }
    public void setDisabilityFacilityScore(Integer disabilityFacilityScore) { this.disabilityFacilityScore = disabilityFacilityScore; }

    public Integer getSecurityFacilityScore() { return securityFacilityScore; }
    public void setSecurityFacilityScore(Integer securityFacilityScore) { this.securityFacilityScore = securityFacilityScore; }

    public Integer getHealthFacilityScore() { return healthFacilityScore; }
    public void setHealthFacilityScore(Integer healthFacilityScore) { this.healthFacilityScore = healthFacilityScore; }

    public Integer getGeneticConservationScore() { return geneticConservationScore; }
    public void setGeneticConservationScore(Integer geneticConservationScore) { this.geneticConservationScore = geneticConservationScore; }

    public Integer getIctIntegrationScore() { return ictIntegrationScore; }
    public void setIctIntegrationScore(Integer ictIntegrationScore) { this.ictIntegrationScore = ictIntegrationScore; }

    public Double getFinalCategoryScore() { return finalCategoryScore; }
    public void setFinalCategoryScore(Double finalCategoryScore) { this.finalCategoryScore = finalCategoryScore; }
}
