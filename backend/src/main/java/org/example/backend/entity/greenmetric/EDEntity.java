package org.example.backend.entity.greenmetric;

import jakarta.persistence.*;

@Entity
public class EDEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private Integer testNumber;

    // Kullanıcıdan alınan veriler
    private Integer sustainabilityCourseCount;     // 6.1
    private Integer totalCourseCount;              // 6.2
    // Otomatik Hesaplanan skorlar
    private Integer courseRatioScore;               // 6.3 (ED.1)

    private Double sustainabilityResearchFund;     // 6.4
    private Double totalResearchFund;              // 6.5
    // Otomatik Hesaplanan skorlar
    private Integer researchFundRatioScore;        // 6.6 (ED.2)

    private Integer sustainabilityPublicationScore; // 6.7 (ED.3)
    private Integer sustainabilityActivityScore;    // 6.8 (ED.4)
    private Integer studentActivityScore;           // 6.9 (ED.5)
    private Integer sustainabilityWebsiteScore;     // 6.10 (ED.6)
    private String sustainabilityWebsiteUrl;        // 6.11
    private Integer sustainabilityReportScore;      // 6.12 (ED.7)
    private String sustainabilityReportUrl;         // 6.13
    private Integer culturalEventScore;             // 6.14 (ED.8)
    private Integer internationalProgramScore;      // 6.15 (ED.9)
    private Integer communityServiceScore;          // 6.16 (ED.10)
    private Integer initiativeScore;                // 6.17 (ED.11)
    private Integer greenJobGraduateCount;          // 6.18
    private Integer coordinationOfficeScore;        // 6.19
    private Integer ictGovernanceLevel;             // 6.20


    private Double finalCategoryScore;              // ED toplam puanı

    // Getter/Setter

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Integer getTestNumber() { return testNumber; }
    public void setTestNumber(Integer testNumber) { this.testNumber = testNumber; }

    public Integer getSustainabilityCourseCount() {
        return sustainabilityCourseCount;
    }

    public void setSustainabilityCourseCount(Integer sustainabilityCourseCount) {
        this.sustainabilityCourseCount = sustainabilityCourseCount;
    }

    public Integer getTotalCourseCount() {
        return totalCourseCount;
    }

    public void setTotalCourseCount(Integer totalCourseCount) {
        this.totalCourseCount = totalCourseCount;
    }

    public Double getSustainabilityResearchFund() {
        return sustainabilityResearchFund;
    }

    public void setSustainabilityResearchFund(Double sustainabilityResearchFund) {
        this.sustainabilityResearchFund = sustainabilityResearchFund;
    }

    public Double getTotalResearchFund() {
        return totalResearchFund;
    }

    public void setTotalResearchFund(Double totalResearchFund) {
        this.totalResearchFund = totalResearchFund;
    }

    public Integer getSustainabilityPublicationScore() {
        return sustainabilityPublicationScore;
    }

    public void setSustainabilityPublicationScore(Integer sustainabilityPublicationScore) {
        this.sustainabilityPublicationScore = sustainabilityPublicationScore;
    }

    public Integer getSustainabilityActivityScore() {
        return sustainabilityActivityScore;
    }

    public void setSustainabilityActivityScore(Integer sustainabilityActivityScore) {
        this.sustainabilityActivityScore = sustainabilityActivityScore;
    }

    public Integer getStudentActivityScore() {
        return studentActivityScore;
    }

    public void setStudentActivityScore(Integer studentActivityScore) {
        this.studentActivityScore = studentActivityScore;
    }

    public Integer getSustainabilityWebsiteScore() {
        return sustainabilityWebsiteScore;
    }

    public void setSustainabilityWebsiteScore(Integer sustainabilityWebsiteScore) {
        this.sustainabilityWebsiteScore = sustainabilityWebsiteScore;
    }

    public String getSustainabilityWebsiteUrl() {
        return sustainabilityWebsiteUrl;
    }

    public void setSustainabilityWebsiteUrl(String sustainabilityWebsiteUrl) {
        this.sustainabilityWebsiteUrl = sustainabilityWebsiteUrl;
    }

    public Integer getSustainabilityReportScore() {
        return sustainabilityReportScore;
    }

    public void setSustainabilityReportScore(Integer sustainabilityReportScore) {
        this.sustainabilityReportScore = sustainabilityReportScore;
    }

    public String getSustainabilityReportUrl() {
        return sustainabilityReportUrl;
    }

    public void setSustainabilityReportUrl(String sustainabilityReportUrl) {
        this.sustainabilityReportUrl = sustainabilityReportUrl;
    }

    public Integer getCulturalEventScore() {
        return culturalEventScore;
    }

    public void setCulturalEventScore(Integer culturalEventScore) {
        this.culturalEventScore = culturalEventScore;
    }

    public Integer getInternationalProgramScore() {
        return internationalProgramScore;
    }

    public void setInternationalProgramScore(Integer internationalProgramScore) {
        this.internationalProgramScore = internationalProgramScore;
    }

    public Integer getCommunityServiceScore() {
        return communityServiceScore;
    }

    public void setCommunityServiceScore(Integer communityServiceScore) {
        this.communityServiceScore = communityServiceScore;
    }

    public Integer getInitiativeScore() {
        return initiativeScore;
    }

    public void setInitiativeScore(Integer initiativeScore) {
        this.initiativeScore = initiativeScore;
    }

    public Integer getGreenJobGraduateCount() {
        return greenJobGraduateCount;
    }

    public void setGreenJobGraduateCount(Integer greenJobGraduateCount) {
        this.greenJobGraduateCount = greenJobGraduateCount;
    }

    public Integer getCoordinationOfficeScore() {
        return coordinationOfficeScore;
    }

    public void setCoordinationOfficeScore(Integer coordinationOfficeScore) {
        this.coordinationOfficeScore = coordinationOfficeScore;
    }

    public Integer getIctGovernanceLevel() {
        return ictGovernanceLevel;
    }

    public void setIctGovernanceLevel(Integer ictGovernanceLevel) {
        this.ictGovernanceLevel = ictGovernanceLevel;
    }

    public Integer getCourseRatioScore() {
        return courseRatioScore;
    }

    public void setCourseRatioScore(Integer courseRatioScore) {
        this.courseRatioScore = courseRatioScore;
    }

    public Integer getResearchFundRatioScore() {
        return researchFundRatioScore;
    }

    public void setResearchFundRatioScore(Integer researchFundRatioScore) {
        this.researchFundRatioScore = researchFundRatioScore;
    }

    public Double getFinalCategoryScore() {
        return finalCategoryScore;
    }

    public void setFinalCategoryScore(Double finalCategoryScore) {
        this.finalCategoryScore = finalCategoryScore;
    }

}
