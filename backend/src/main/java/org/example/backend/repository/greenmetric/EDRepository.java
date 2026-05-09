package org.example.backend.repository.greenmetric;

import org.example.backend.entity.greenmetric.EDEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EDRepository extends JpaRepository<EDEntity, Long> {

    // Test number ve kullanıcı idsine göre alma.
    EDEntity findByUserIdAndTestNumber(Long userId, Integer testNumber);

    // Opsiyonel: kullanıcının en son test numarasını bulmak için
    EDEntity findTopByUserIdOrderByTestNumberDesc(Long userId);

}
