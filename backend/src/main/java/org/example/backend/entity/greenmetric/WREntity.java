package org.example.backend.entity.greenmetric;

import jakarta.persistence.*;

@Entity
public class WREntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private Integer testNumber;


    private Integer waterConservationProgramScore;     // WR.1 puanı
    private Integer waterRecyclingProgramScore;        // WR.2 puanı
    private Integer waterEfficientDeviceUsageScore;    // WR.3 puanı
    private Integer treatedWaterUsageScore;            // WR.4 puanı
    private Integer waterPollutionControlScore;        // WR.5 puanı

    private Integer waterManagementICTLevel;           // WR.6 - bilgi amaçlı

    private Double finalCategoryScore;

    // === GETTER - SETTER ===

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Integer getTestNumber() { return testNumber; }
    public void setTestNumber(Integer testNumber) { this.testNumber = testNumber; }

    public Integer getWaterConservationProgramScore() { return waterConservationProgramScore; }
    public void setWaterConservationProgramScore(Integer score) { this.waterConservationProgramScore = score; }

    public Integer getWaterRecyclingProgramScore() { return waterRecyclingProgramScore; }
    public void setWaterRecyclingProgramScore(Integer score) { this.waterRecyclingProgramScore = score; }

    public Integer getWaterEfficientDeviceUsageScore() { return waterEfficientDeviceUsageScore; }
    public void setWaterEfficientDeviceUsageScore(Integer score) { this.waterEfficientDeviceUsageScore = score; }

    public Integer getTreatedWaterUsageScore() { return treatedWaterUsageScore; }
    public void setTreatedWaterUsageScore(Integer score) { this.treatedWaterUsageScore = score; }

    public Integer getWaterPollutionControlScore() { return waterPollutionControlScore; }
    public void setWaterPollutionControlScore(Integer score) { this.waterPollutionControlScore = score; }

    public Integer getWaterManagementICTLevel() { return waterManagementICTLevel; }
    public void setWaterManagementICTLevel(Integer waterManagementICTLevel) { this.waterManagementICTLevel = waterManagementICTLevel; }

    public Double getFinalCategoryScore() { return finalCategoryScore; }
    public void setFinalCategoryScore(Double score) { this.finalCategoryScore = score; }
}