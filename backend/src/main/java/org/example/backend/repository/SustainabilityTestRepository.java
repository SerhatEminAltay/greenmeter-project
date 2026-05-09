package org.example.backend.repository;

import org.example.backend.entity.SustainabilityTestEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SustainabilityTestRepository extends JpaRepository<SustainabilityTestEntity, Long> {

    // ✅ userId ve testNumber'a göre getir
    SustainabilityTestEntity findByUserIdAndTestNumber(long userId, int testNumber);
    // ✅ kullanıcının son testini getir
    SustainabilityTestEntity findTopByUserIdOrderByTestNumberDesc(long userId);
    List<SustainabilityTestEntity> findAllByUserIdOrderByTestNumberDesc(long userId);
}

