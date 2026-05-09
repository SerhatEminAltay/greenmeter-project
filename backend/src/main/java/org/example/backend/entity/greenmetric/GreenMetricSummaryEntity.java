package org.example.backend.entity.greenmetric;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class GreenMetricSummaryEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private Integer testNumber;

    private LocalDateTime createdAt;

    private Long siScore;
    private Long ecScore;
    private Long wsScore;
    private Long wrScore;
    private Long trScore;
    private Long edScore;

    private Double totalScore10k;
    private Double totalScore100;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    // === GETTER-SETTER ===
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Integer getTestNumber() { return testNumber; }
    public void setTestNumber(Integer testNumber) { this.testNumber = testNumber; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public Long getSiScore() { return siScore; }
    public void setSiScore(Long siScore) { this.siScore = siScore; }

    public Long getEcScore() { return ecScore; }
    public void setEcScore(Long ecScore) { this.ecScore = ecScore; }

    public Long getWsScore() { return wsScore; }
    public void setWsScore(Long wsScore) { this.wsScore = wsScore; }

    public Long getWrScore() { return wrScore; }
    public void setWrScore(Long wrScore) { this.wrScore = wrScore; }

    public Long getTrScore() { return trScore; }
    public void setTrScore(Long trScore) { this.trScore = trScore; }

    public Long getEdScore() { return edScore; }
    public void setEdScore(Long edScore) { this.edScore = edScore; }

    public Double getTotalScore10k() { return totalScore10k; }
    public void setTotalScore10k(Double totalScore10k) { this.totalScore10k = totalScore10k; }

    public Double getTotalScore100() { return totalScore100; }
    public void setTotalScore100(Double totalScore100) { this.totalScore100 = totalScore100; }
}