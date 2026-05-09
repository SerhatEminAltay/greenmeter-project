package org.example.backend.repository.greenmetric;

import org.example.backend.entity.greenmetric.GreenMetricSummaryEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GreenMetricSummaryRepository extends JpaRepository<GreenMetricSummaryEntity, Long> {

    // ✅ Kullanıcının belirli bir test verisini getir (güvenli erişim)
    GreenMetricSummaryEntity findByUserIdAndTestNumber(Long userId, Integer testNumber);

    // ✅ Belirli bir kullanıcının son test verisini getir (yeni test numarası için kullanılır)
    GreenMetricSummaryEntity findTopByUserIdOrderByTestNumberDesc(Long userId);

    List<GreenMetricSummaryEntity> findAllByUserIdOrderByTestNumberDesc(Long userId);
}
