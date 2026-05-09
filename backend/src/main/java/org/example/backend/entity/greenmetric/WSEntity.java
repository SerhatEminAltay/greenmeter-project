package org.example.backend.entity.greenmetric;

import jakarta.persistence.*;

@Entity
public class WSEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private Integer testNumber;

    // 3.1 (WS.1) - Üniversite atıkları için 3R programı
    private Integer threeRProgramScore;

    // 3.2 (WS.2) - Kağıt/plastik azaltma programı
    private Integer paperPlasticReductionScore;

    // 3.3 - Üretilen organik atık miktarı
    private Double totalOrganicWaste;

    // 3.4 - İşlenen organik atık miktarı
    private Double processedOrganicWaste;

    // 3.5 (WS.3) - Organik atık bertaraf puanı
    private Integer organicWasteTreatmentScore;

    // 3.6 - Üretilen inorganik atık miktarı
    private Double totalInorganicWaste;

    // 3.7 - İşlenen inorganik atık miktarı
    private Double processedInorganicWaste;

    // 3.8 (WS.4) - İnorganik atık arıtma puanı
    private Integer inorganicWasteTreatmentScore;

    // 3.9 - Üretilen zehirli atık miktarı
    private Double totalToxicWaste;

    // 3.10 - İşlenen zehirli atık miktarı
    private Double processedToxicWaste;

    // 3.11 (WS.5) - Zehirli atık bertaraf puanı
    private Integer toxicWasteTreatmentScore;

    // 3.12 (WS.6) - Kanalizasyon arıtma yöntemi
    private Integer sewageTreatmentScore;

    // 3.13 - BİT kullanımı düzeyi
    private Integer ictWasteManagementLevel;

    // Final WS puanı
    private Double finalCategoryScore;

    // === GETTER - SETTER ===

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Integer getTestNumber() { return testNumber; }
    public void setTestNumber(Integer testNumber) { this.testNumber = testNumber; }

    public Integer getThreeRProgramScore() { return threeRProgramScore; }
    public void setThreeRProgramScore(Integer threeRProgramScore) { this.threeRProgramScore = threeRProgramScore; }

    public Integer getPaperPlasticReductionScore() { return paperPlasticReductionScore; }
    public void setPaperPlasticReductionScore(Integer paperPlasticReductionScore) { this.paperPlasticReductionScore = paperPlasticReductionScore; }

    public Double getTotalOrganicWaste() { return totalOrganicWaste; }
    public void setTotalOrganicWaste(Double totalOrganicWaste) { this.totalOrganicWaste = totalOrganicWaste; }

    public Double getProcessedOrganicWaste() { return processedOrganicWaste; }
    public void setProcessedOrganicWaste(Double processedOrganicWaste) { this.processedOrganicWaste = processedOrganicWaste; }

    public Integer getOrganicWasteTreatmentScore() { return organicWasteTreatmentScore; }
    public void setOrganicWasteTreatmentScore(Integer organicWasteTreatmentScore) { this.organicWasteTreatmentScore = organicWasteTreatmentScore; }

    public Double getTotalInorganicWaste() { return totalInorganicWaste; }
    public void setTotalInorganicWaste(Double totalInorganicWaste) { this.totalInorganicWaste = totalInorganicWaste; }

    public Double getProcessedInorganicWaste() { return processedInorganicWaste; }
    public void setProcessedInorganicWaste(Double processedInorganicWaste) { this.processedInorganicWaste = processedInorganicWaste; }

    public Integer getInorganicWasteTreatmentScore() { return inorganicWasteTreatmentScore; }
    public void setInorganicWasteTreatmentScore(Integer inorganicWasteTreatmentScore) { this.inorganicWasteTreatmentScore = inorganicWasteTreatmentScore; }

    public Double getTotalToxicWaste() { return totalToxicWaste; }
    public void setTotalToxicWaste(Double totalToxicWaste) { this.totalToxicWaste = totalToxicWaste; }

    public Double getProcessedToxicWaste() { return processedToxicWaste; }
    public void setProcessedToxicWaste(Double processedToxicWaste) { this.processedToxicWaste = processedToxicWaste; }

    public Integer getToxicWasteTreatmentScore() { return toxicWasteTreatmentScore; }
    public void setToxicWasteTreatmentScore(Integer toxicWasteTreatmentScore) { this.toxicWasteTreatmentScore = toxicWasteTreatmentScore; }

    public Integer getSewageTreatmentScore() { return sewageTreatmentScore; }
    public void setSewageTreatmentScore(Integer sewageTreatmentScore) { this.sewageTreatmentScore = sewageTreatmentScore; }

    public Integer getIctWasteManagementLevel() { return ictWasteManagementLevel; }
    public void setIctWasteManagementLevel(Integer ictWasteManagementLevel) { this.ictWasteManagementLevel = ictWasteManagementLevel; }

    public Double getFinalCategoryScore() { return finalCategoryScore; }
    public void setFinalCategoryScore(Double finalCategoryScore) { this.finalCategoryScore = finalCategoryScore; }
}
