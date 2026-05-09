package org.example.backend.repository.greenmetric;

import org.example.backend.entity.greenmetric.TREntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TRRepository extends JpaRepository<TREntity, Long> {

    // ✅ Kullanıcının belirli bir test verisini getirir
    TREntity findByUserIdAndTestNumber(Long userId, Integer testNumber);

    // (Opsiyonel) Son girilen testi almak istersen
    TREntity findTopByUserIdOrderByTestNumberDesc(Long userId);
}
