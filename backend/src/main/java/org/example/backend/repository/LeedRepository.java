package org.example.backend.repository;

import org.example.backend.entity.LeedEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LeedRepository extends JpaRepository<LeedEntity, Long> {

    // ✅ Kullanıcının belirli bir testini getir
    LeedEntity findByUserIdAndTestNumber(Long userId, Integer testNumber);

    // ✅ Kullanıcının son testini getir
    LeedEntity findTopByUserIdOrderByTestNumberDesc(Long userId);

    List<LeedEntity> findAllByUserIdOrderByTestNumberDesc(Long userId);
}
