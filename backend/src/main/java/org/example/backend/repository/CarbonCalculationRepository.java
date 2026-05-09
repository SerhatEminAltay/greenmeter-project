package org.example.backend.repository;

import org.example.backend.entity.CarbonCalculationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CarbonCalculationRepository extends JpaRepository<CarbonCalculationEntity, Long> {
    CarbonCalculationEntity findByUserIdAndTestNumber(Long userId, Integer testNumber);
    CarbonCalculationEntity findTopByUserIdOrderByTestNumberDesc(Long userId);
    List<CarbonCalculationEntity> findAllByUserIdOrderByTestNumberDesc(Long userId);
}