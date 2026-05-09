package org.example.backend.service;

import org.example.backend.entity.SustainabilityTestEntity;
import org.example.backend.repository.SustainabilityTestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SustainabilityTestService {

    @Autowired
    private SustainabilityTestRepository repository;

    // ✅ Testi kaydederken testNumber otomatik verilir
    public SustainabilityTestEntity calculateAndSaveWithTestNumber(SustainabilityTestEntity entity) {
        long userId = entity.getUserId();

        // Son test numarasını bul
        SustainabilityTestEntity lastTest = repository.findTopByUserIdOrderByTestNumberDesc(userId);
        int nextTestNumber = (lastTest == null) ? 1 : lastTest.getTestNumber() + 1;

        entity.setTestNumber(nextTestNumber);

        return calculateAndSave(entity); // normal hesaplamaya gönder
    }

    // ✅ Normal hesaplama işlemi
    public SustainabilityTestEntity calculateAndSave(SustainabilityTestEntity entity) {
        int totalScore =
                entity.getQ1() + entity.getQ2() + entity.getQ3() + entity.getQ4() + entity.getQ5() +
                        entity.getQ6() + entity.getQ7() + entity.getQ8() + entity.getQ9() + entity.getQ10() +
                        entity.getQ11() + entity.getQ12() + entity.getQ13() + entity.getQ14() + entity.getQ15();

        entity.setTotalScore(totalScore);

        String feedback;
        if (totalScore >= 60) {
            feedback = "Sürdürülebilirlik bilinciniz oldukça yüksek, tebrikler!";
        } else if (totalScore >= 40) {
            feedback = "İyi bir yoldasınız, birkaç alışkanlıkla daha da gelişebilirsiniz.";
        } else {
            feedback = "Sürdürülebilirlik konusunda farkındalığınızı artırmanız faydalı olur.";
        }

        entity.setFeedbackMessage(feedback);
        return repository.save(entity);
    }

    // ✅ Belirli userId ve testNumber'a göre veriyi getir
    public SustainabilityTestEntity getByUserIdAndTestNumber(long userId, int testNumber) {
        return repository.findByUserIdAndTestNumber(userId, testNumber);
    }

    public List<SustainabilityTestEntity> getAllByUserId(Long userId) {
        return repository.findAllByUserIdOrderByTestNumberDesc(userId);
    }
}

