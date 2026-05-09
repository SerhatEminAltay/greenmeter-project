package org.example.backend.repository.greenmetric;

import org.example.backend.entity.greenmetric.WSEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WSRepository extends JpaRepository<WSEntity, Long> {

    // ✅ Belirli kullanıcı ve testNumber'a göre veri getir
    WSEntity findByUserIdAndTestNumber(Long userId, Integer testNumber);

    // ✅ Son test numarasını bulmak için
    WSEntity findTopByUserIdOrderByTestNumberDesc(Long userId);
}
