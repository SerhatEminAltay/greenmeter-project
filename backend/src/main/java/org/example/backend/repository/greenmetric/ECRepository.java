package org.example.backend.repository.greenmetric;

import org.example.backend.entity.greenmetric.ECEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ECRepository extends JpaRepository<ECEntity, Long> {

    // Test number ve kullanıcı idsine göre alma.
    ECEntity findByUserIdAndTestNumber(Long userId, Integer testNumber);

    // Opsiyonel: kullanıcının en son test numarasını bulmak için
    ECEntity findTopByUserIdOrderByTestNumberDesc(Long userId);

}
