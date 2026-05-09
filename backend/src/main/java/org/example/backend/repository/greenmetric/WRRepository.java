package org.example.backend.repository.greenmetric;

import org.example.backend.entity.greenmetric.WREntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WRRepository extends JpaRepository<WREntity, Long> {

    // ✅ Kullanıcının belirli bir test verisini getirir
    WREntity findByUserIdAndTestNumber(Long userId, Integer testNumber);

    // ✅ Son yapılan testi almak için
    WREntity findTopByUserIdOrderByTestNumberDesc(Long userId);
}
