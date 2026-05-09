package org.example.backend.entity.greenmetric;

import jakarta.persistence.*;

@Entity
public class TREntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Kullanıcıya ait ID (gelecekte kullanıcıya göre veri çekmek için)
    private Long userId;

    private Integer testNumber;

    // 5.1–5.3: Araç sayıları (otomatik puanlama için kullanılacak, puanlanmaz)
    private Integer universityVehicleCount;
    private Integer dailyIncomingVehicleCount;
    private Integer dailyIncomingMotorbikeCount;

    // 5.4 (TR.1): Toplam araç / nüfus oranına dayalı otomatik puanlama
    private Integer totalVehiclePerCapitaScore;

    // 5.5 (TR.2): Servis hizmeti seçimi
    private Integer shuttleServiceLevelScore;

    // 5.6–5.8: Servis bilgileri (puanlanmaz)
    private Integer shuttleServiceCount;
    private Integer shuttleAvgPassengerCount;
    private Integer shuttleTripPerDay;

    // 5.9 (TR.3): ZEV destek seviyesi
    private Integer zevSupportScore;

    // 5.10: Ortalama ZEV sayısı (kullanıcı girişi)
    private Integer avgZEVCount;

    // 5.11 (TR.4): ZEV / nüfus oranına göre otomatik puanlama
    private Integer zevPerCapitaScore;

    // 5.12: Toplam park alanı (m²)
    private Double totalParkingArea;

    // 5.13 (TR.5): Park alanı oranına göre otomatik punalama
    private Integer parkingAreaRatioScore;

    // 5.14 (TR.6): Park azaltma programı
    private Integer parkingReductionProgramScore;

    // 5.15 (TR.7): Özel araç azaltma girişimleri
    private Integer privateVehicleReductionInitiativesScore;

    // 5.16 (TR.8): Yaya yolu destek seviyesi
    private Integer pedestrianPathSupportScore;

    // 5.17: Ortalama araç günlük mesafe (km)
    private Double avgVehicleTravelDistance;

    // 5.18: BİT ile ulaşım yönetimi düzeyi (puanlanmaz)
    private Integer ictTransportationProgramLevel;

    // Final puan (TR toplam)
    private Double finalCategoryScore;

    // ===== Getter ve Setter'lar =====

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }


    public Integer getTestNumber() { return testNumber; }

    public void setTestNumber(Integer testNumber) { this.testNumber = testNumber; }

    public Integer getUniversityVehicleCount() { return universityVehicleCount; }
    public void setUniversityVehicleCount(Integer universityVehicleCount) { this.universityVehicleCount = universityVehicleCount; }

    public Integer getDailyIncomingVehicleCount() { return dailyIncomingVehicleCount; }
    public void setDailyIncomingVehicleCount(Integer dailyIncomingVehicleCount) { this.dailyIncomingVehicleCount = dailyIncomingVehicleCount; }

    public Integer getDailyIncomingMotorbikeCount() { return dailyIncomingMotorbikeCount; }
    public void setDailyIncomingMotorbikeCount(Integer dailyIncomingMotorbikeCount) { this.dailyIncomingMotorbikeCount = dailyIncomingMotorbikeCount; }

    public Integer getTotalVehiclePerCapitaScore() { return totalVehiclePerCapitaScore; }
    public void setTotalVehiclePerCapitaScore(Integer totalVehiclePerCapitaScore) { this.totalVehiclePerCapitaScore = totalVehiclePerCapitaScore; }

    public Integer getShuttleServiceLevelScore() { return shuttleServiceLevelScore; }
    public void setShuttleServiceLevelScore(Integer shuttleServiceLevelScore) { this.shuttleServiceLevelScore = shuttleServiceLevelScore; }

    public Integer getShuttleServiceCount() { return shuttleServiceCount; }
    public void setShuttleServiceCount(Integer shuttleServiceCount) { this.shuttleServiceCount = shuttleServiceCount; }

    public Integer getShuttleAvgPassengerCount() { return shuttleAvgPassengerCount; }
    public void setShuttleAvgPassengerCount(Integer shuttleAvgPassengerCount) { this.shuttleAvgPassengerCount = shuttleAvgPassengerCount; }

    public Integer getShuttleTripPerDay() { return shuttleTripPerDay; }
    public void setShuttleTripPerDay(Integer shuttleTripPerDay) { this.shuttleTripPerDay = shuttleTripPerDay; }

    public Integer getZevSupportScore() { return zevSupportScore; }
    public void setZevSupportScore(Integer zevSupportScore) { this.zevSupportScore = zevSupportScore; }

    public Integer getAvgZEVCount() { return avgZEVCount; }
    public void setAvgZEVCount(Integer avgZEVCount) { this.avgZEVCount = avgZEVCount; }

    public Integer getZevPerCapitaScore() { return zevPerCapitaScore; }
    public void setZevPerCapitaScore(Integer zevPerCapitaScore) { this.zevPerCapitaScore = zevPerCapitaScore; }

    public Double getTotalParkingArea() { return totalParkingArea; }
    public void setTotalParkingArea(Double totalParkingArea) { this.totalParkingArea = totalParkingArea; }

    public Integer getParkingAreaRatioScore() { return parkingAreaRatioScore; }
    public void setParkingAreaRatioScore(Integer parkingAreaRatioScore) { this.parkingAreaRatioScore = parkingAreaRatioScore; }

    public Integer getParkingReductionProgramScore() { return parkingReductionProgramScore; }
    public void setParkingReductionProgramScore(Integer parkingReductionProgramScore) { this.parkingReductionProgramScore = parkingReductionProgramScore; }

    public Integer getPrivateVehicleReductionInitiativesScore() { return privateVehicleReductionInitiativesScore; }
    public void setPrivateVehicleReductionInitiativesScore(Integer privateVehicleReductionInitiativesScore) { this.privateVehicleReductionInitiativesScore = privateVehicleReductionInitiativesScore; }

    public Integer getPedestrianPathSupportScore() { return pedestrianPathSupportScore; }
    public void setPedestrianPathSupportScore(Integer pedestrianPathSupportScore) { this.pedestrianPathSupportScore = pedestrianPathSupportScore; }

    public Double getAvgVehicleTravelDistance() { return avgVehicleTravelDistance; }
    public void setAvgVehicleTravelDistance(Double avgVehicleTravelDistance) { this.avgVehicleTravelDistance = avgVehicleTravelDistance; }

    public Integer getIctTransportationProgramLevel() { return ictTransportationProgramLevel; }
    public void setIctTransportationProgramLevel(Integer ictTransportationProgramLevel) { this.ictTransportationProgramLevel = ictTransportationProgramLevel; }

    public Double getFinalCategoryScore() { return finalCategoryScore; }
    public void setFinalCategoryScore(Double finalCategoryScore) { this.finalCategoryScore = finalCategoryScore; }
}
