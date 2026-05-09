package org.example.backend.controller.greenmetric;

import jakarta.servlet.http.HttpServletRequest;
import org.example.backend.entity.greenmetric.WREntity;
import org.example.backend.repository.greenmetric.WRRepository;
import org.example.backend.service.auth.JwtUtil;
import org.example.backend.service.greenmetric.WRService;
import org.example.backend.service.greenmetric.GreenMetricSummaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/greenmetric/wr")
public class WRController {

    @Autowired private WRService wrService;
    @Autowired private WRRepository wrRepository;
    @Autowired private GreenMetricSummaryService summaryService;
    @Autowired private JwtUtil jwtUtil;

    // ✅ WR verisini kaydeder, hesaplar ve summary günceller
    @PostMapping("/add")
    public WREntity submitWRData(@RequestBody WREntity entity, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        entity.setUserId(userId);

        // ✅ TestNumber belirlenir
        WREntity lastTest = wrRepository.findTopByUserIdOrderByTestNumberDesc(userId);
        int nextTestNumber = lastTest == null ? 1 : lastTest.getTestNumber() + 1;
        entity.setTestNumber(nextTestNumber);

        // Hesaplamaları yap
        wrService.calculateDerivedFields(entity);
        wrService.calculateFinalCategoryScore(entity);

        // Kaydet
        WREntity saved = wrRepository.save(entity);

        // ✅ Summary güncellenir
        summaryService.updateCategoryScore("WR", saved.getTestNumber(), saved.getFinalCategoryScore(), userId);

        return saved;
    }

    // ✅ Belirli kullanıcıya ait belirli test verisini getir
    @GetMapping("/{testNumber}")
    public WREntity getWRDataByUserAndTestNumber(@PathVariable Integer testNumber, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        return wrRepository.findByUserIdAndTestNumber(userId, testNumber);
    }
}
