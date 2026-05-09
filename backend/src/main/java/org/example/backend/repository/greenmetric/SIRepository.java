package org.example.backend.repository.greenmetric;

import org.example.backend.entity.greenmetric.SIEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SIRepository extends JpaRepository<SIEntity, Long> {

    // Yeni test numarası üretmek için
    SIEntity findTopByUserIdOrderByTestNumberDesc(Long userId);

    // Belirli kullanıcı ve testNumber'a göre veri almak için
    SIEntity findByUserIdAndTestNumber(Long userId, Integer testNumber);

}
