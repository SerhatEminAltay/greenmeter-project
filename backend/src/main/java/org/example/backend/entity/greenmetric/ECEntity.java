package org.example.backend.entity.greenmetric;

import jakarta.persistence.*;

@Entity
public class ECEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private Integer testNumber;

    // 2.1 (EC.1) - Enerji tasarruflu cihaz kullanımı (1-5 arası seçim)
    private Integer efficientDeviceUsageScore;

    // 2.2 - Akıllı bina alanı (m² cinsinden)
    private Double smartBuildingArea;

    // 2.3 (EC.2) - Akıllı bina uygulama seviyesi (otomatik hesaplanacak)
    private Integer smartBuildingImplementationScore;

    // 2.4 (EC.3) - Yenilenebilir enerji kaynaklarının sayısı (1-5 arası seçim)
    private Integer renewableEnergySourceCountScore;

    // 2.5 – Yenilenebilir enerji kaynakları üretim miktarları (kWh cinsinden)
    private Double biodieselProduction;
    private Double biomassProduction;
    private Double solarEnergyProduction;
    private Double geothermalProduction;
    private Double windEnergyProduction;
    private Double hydroelectricProduction;
    private Double cogenerationProduction;

    // 2.5 - Yenilenebilir enerji üretimi miktarı (kWh)
    private Double renewableEnergyProduction;

    // 2.6 - Toplam elektrik kullanımı (kWh cinsinden)
    private Double totalElectricityUsage;

    // 2.7 (EC.4) - Kişi başı elektrik kullanımı puanı (otomatik hesaplanacak)
    private Integer electricityUsagePerCapitaScore;

    // 2.8 (EC.5) - Yenilenebilir enerji oranı puanı (otomatik hesaplanacak)
    private Integer renewableEnergyRatioScore;

    // 2.9 (EC.6) - Yeşil bina uygulama unsurları (1-5 arası seçim)
    private Integer greenBuildingImplementationScore;

    // 2.10 (EC.7) - Sera gazı azaltma programları (1-5 arası seçim)
    private Integer emissionReductionProgramScore;

    // 2.11 hesaplama için ulaşım verileri:

    // Servis Otobüsü
    private Integer shuttleBusCount;
    private Integer shuttleTripCountPerDay;
    private Double shuttleAverageDistanceKm;

    // Özel Araçlar
    private Integer carCount;
    private Double carAverageDistanceKm;

    // Motosiklet
    private Integer motorbikeCount;
    private Double motorbikeAverageDistanceKm;

    // 2.11 - Otomatik hesaplanacak: Toplam karbon ayak izi (metrik ton)
    private Double carbonFootprint;

    // 2.12 (EC.8) - Karbon ayak izi kişi başına puanı (otomatik hesaplanacak)
    private Integer carbonFootprintPerCapitaScore;

    // 2.13 (EC.9) - Yenilikçi enerji ve iklim programları (1-5 arası seçim)
    private Integer innovationProgramCountScore;

    // 2.14 (EC.10) - İklim değişikliği ile ilgili üniversite programları (1-5 arası seçim)
    private Integer climateChangeProgramScore;

    // 2.15 - BİT ile planlama ve izleme düzeyi (1-5 arası seçim)
    private Integer ictBasedProgramScore;

    // Final EC puanı (otomatik hesaplanacak)
    private Double finalCategoryScore;

    // ===== GETTER - SETTER =====

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Integer getTestNumber() { return testNumber; }
    public void setTestNumber(Integer testNumber) { this.testNumber = testNumber; }

    public Integer getEfficientDeviceUsageScore() { return efficientDeviceUsageScore; }
    public void setEfficientDeviceUsageScore(Integer efficientDeviceUsageScore) { this.efficientDeviceUsageScore = efficientDeviceUsageScore; }

    public Double getSmartBuildingArea() { return smartBuildingArea; }
    public void setSmartBuildingArea(Double smartBuildingArea) { this.smartBuildingArea = smartBuildingArea; }

    public Integer getSmartBuildingImplementationScore() { return smartBuildingImplementationScore; }
    public void setSmartBuildingImplementationScore(Integer smartBuildingImplementationScore) { this.smartBuildingImplementationScore = smartBuildingImplementationScore; }

    public Integer getRenewableEnergySourceCountScore() { return renewableEnergySourceCountScore; }
    public void setRenewableEnergySourceCountScore(Integer renewableEnergySourceCountScore) { this.renewableEnergySourceCountScore = renewableEnergySourceCountScore; }

    public Double getBiodieselProduction() { return biodieselProduction; }
    public void setBiodieselProduction(Double biodieselProduction) { this.biodieselProduction = biodieselProduction; }

    public Double getBiomassProduction() { return biomassProduction; }
    public void setBiomassProduction(Double biomassProduction) { this.biomassProduction = biomassProduction; }

    public Double getSolarEnergyProduction() { return solarEnergyProduction; }
    public void setSolarEnergyProduction(Double solarEnergyProduction) { this.solarEnergyProduction = solarEnergyProduction; }

    public Double getGeothermalProduction() { return geothermalProduction; }
    public void setGeothermalProduction(Double geothermalProduction) { this.geothermalProduction = geothermalProduction; }

    public Double getWindEnergyProduction() { return windEnergyProduction; }
    public void setWindEnergyProduction(Double windEnergyProduction) { this.windEnergyProduction = windEnergyProduction; }

    public Double getHydroelectricProduction() { return hydroelectricProduction; }
    public void setHydroelectricProduction(Double hydroelectricProduction) { this.hydroelectricProduction = hydroelectricProduction; }

    public Double getCogenerationProduction() { return cogenerationProduction; }
    public void setCogenerationProduction(Double cogenerationProduction) { this.cogenerationProduction = cogenerationProduction; }

    public Double getRenewableEnergyProduction() { return renewableEnergyProduction; }
    public void setRenewableEnergyProduction(Double renewableEnergyProduction) { this.renewableEnergyProduction = renewableEnergyProduction; }

    public Double getTotalElectricityUsage() { return totalElectricityUsage; }
    public void setTotalElectricityUsage(Double totalElectricityUsage) { this.totalElectricityUsage = totalElectricityUsage; }

    public Integer getElectricityUsagePerCapitaScore() { return electricityUsagePerCapitaScore; }
    public void setElectricityUsagePerCapitaScore(Integer electricityUsagePerCapitaScore) { this.electricityUsagePerCapitaScore = electricityUsagePerCapitaScore; }

    public Integer getRenewableEnergyRatioScore() { return renewableEnergyRatioScore; }
    public void setRenewableEnergyRatioScore(Integer renewableEnergyRatioScore) { this.renewableEnergyRatioScore = renewableEnergyRatioScore; }

    public Integer getGreenBuildingImplementationScore() { return greenBuildingImplementationScore; }
    public void setGreenBuildingImplementationScore(Integer greenBuildingImplementationScore) { this.greenBuildingImplementationScore = greenBuildingImplementationScore; }

    public Integer getEmissionReductionProgramScore() { return emissionReductionProgramScore; }
    public void setEmissionReductionProgramScore(Integer emissionReductionProgramScore) { this.emissionReductionProgramScore = emissionReductionProgramScore; }

    public Integer getShuttleBusCount() { return shuttleBusCount; }
    public void setShuttleBusCount(Integer shuttleBusCount) { this.shuttleBusCount = shuttleBusCount; }

    public Integer getShuttleTripCountPerDay() { return shuttleTripCountPerDay; }
    public void setShuttleTripCountPerDay(Integer shuttleTripCountPerDay) { this.shuttleTripCountPerDay = shuttleTripCountPerDay; }

    public Double getShuttleAverageDistanceKm() { return shuttleAverageDistanceKm; }
    public void setShuttleAverageDistanceKm(Double shuttleAverageDistanceKm) { this.shuttleAverageDistanceKm = shuttleAverageDistanceKm; }

    public Integer getCarCount() { return carCount; }
    public void setCarCount(Integer carCount) { this.carCount = carCount; }

    public Double getCarAverageDistanceKm() { return carAverageDistanceKm; }
    public void setCarAverageDistanceKm(Double carAverageDistanceKm) { this.carAverageDistanceKm = carAverageDistanceKm; }

    public Integer getMotorbikeCount() { return motorbikeCount; }
    public void setMotorbikeCount(Integer motorbikeCount) { this.motorbikeCount = motorbikeCount; }

    public Double getMotorbikeAverageDistanceKm() { return motorbikeAverageDistanceKm; }
    public void setMotorbikeAverageDistanceKm(Double motorbikeAverageDistanceKm) { this.motorbikeAverageDistanceKm = motorbikeAverageDistanceKm; }

    public Double getCarbonFootprint() { return carbonFootprint; }
    public void setCarbonFootprint(Double carbonFootprint) { this.carbonFootprint = carbonFootprint; }

    public Integer getCarbonFootprintPerCapitaScore() { return carbonFootprintPerCapitaScore; }
    public void setCarbonFootprintPerCapitaScore(Integer carbonFootprintPerCapitaScore) { this.carbonFootprintPerCapitaScore = carbonFootprintPerCapitaScore; }

    public Integer getInnovationProgramCountScore() { return innovationProgramCountScore; }
    public void setInnovationProgramCountScore(Integer innovationProgramCountScore) { this.innovationProgramCountScore = innovationProgramCountScore; }

    public Integer getClimateChangeProgramScore() { return climateChangeProgramScore; }
    public void setClimateChangeProgramScore(Integer climateChangeProgramScore) { this.climateChangeProgramScore = climateChangeProgramScore; }

    public Integer getIctBasedProgramScore() { return ictBasedProgramScore; }
    public void setIctBasedProgramScore(Integer ictBasedProgramScore) { this.ictBasedProgramScore = ictBasedProgramScore; }


    public Double getFinalCategoryScore() { return finalCategoryScore; }
    public void setFinalCategoryScore(Double finalCategoryScore) { this.finalCategoryScore = finalCategoryScore; }
}
