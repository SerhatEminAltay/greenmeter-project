package org.example.backend.service.greenmetric;

import org.example.backend.entity.greenmetric.GreenMetricSummaryEntity;
import org.example.backend.repository.greenmetric.GreenMetricSummaryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class GreenMetricSummaryService {

    @Autowired
    private GreenMetricSummaryRepository summaryRepository;

    // ✅ Skorları günceller veya yeni test oluşturur
    public void updateCategoryScore(String category, Integer testNumber, Double newScore, Long userId) {
        // userId + testNumber kombinasyonuyla eşleşen summary aranır
        GreenMetricSummaryEntity summary = summaryRepository.findByUserIdAndTestNumber(userId, testNumber);

        // Eğer mevcut test yoksa yeni bir summary oluştur
        if (summary == null) {
            summary = new GreenMetricSummaryEntity();
            summary.setUserId(userId);
            summary.setTestNumber(testNumber);
        }

        // Kategoriye göre ilgili alanı güncelle
        switch (category.toUpperCase()) {
            case "SI" -> summary.setSiScore(newScore.longValue());
            case "EC" -> summary.setEcScore(newScore.longValue());
            case "WS" -> summary.setWsScore(newScore.longValue());
            case "WR" -> summary.setWrScore(newScore.longValue());
            case "TR" -> summary.setTrScore(newScore.longValue());
            case "ED" -> summary.setEdScore(newScore.longValue());
            default -> {
                System.out.println("❌ Geçersiz kategori: " + category);
                return;
            }
        }

        // Toplam puanları yeniden hesapla
        recalculateTotals(summary);
        summaryRepository.save(summary);
    }

    // ✅ Manuel skor gönderildiğinde (opsiyonel)
    public GreenMetricSummaryEntity calculateAndSaveOverallScore(GreenMetricSummaryEntity entity) {
        recalculateTotals(entity);
        return summaryRepository.save(entity);
    }

    // ✅ Son test numarasını bulur
    public int getLatestTestNumberForUser(Long userId) {
        GreenMetricSummaryEntity last = summaryRepository.findTopByUserIdOrderByTestNumberDesc(userId);
        return (last == null) ? 0 : last.getTestNumber();
    }

    // ✅ userId ve testNumber'a göre summary getir
    public GreenMetricSummaryEntity getSummaryByUserAndTestNumber(Long userId, Integer testNumber) {
        return summaryRepository.findByUserIdAndTestNumber(userId, testNumber);
    }

    // ✅ Toplam puanları hesapla
    private void recalculateTotals(GreenMetricSummaryEntity summary) {
        double total = getSafe(summary.getSiScore())
                + getSafe(summary.getEcScore())
                + getSafe(summary.getWsScore())
                + getSafe(summary.getWrScore())
                + getSafe(summary.getTrScore())
                + getSafe(summary.getEdScore());

        summary.setTotalScore10k(total);
        summary.setTotalScore100((total / 10000.0) * 100);
    }

    private double getSafe(Long val) {
        return val != null ? val : 0;
    }

    public List<GreenMetricSummaryEntity> getAllByUserId(Long userId) {
        return summaryRepository.findAllByUserIdOrderByTestNumberDesc(userId);
    }
}
