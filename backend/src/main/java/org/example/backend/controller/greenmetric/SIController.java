package org.example.backend.controller.greenmetric;

import jakarta.servlet.http.HttpServletRequest;
import org.example.backend.entity.greenmetric.SIEntity;
import org.example.backend.repository.greenmetric.SIRepository;
import org.example.backend.service.auth.JwtUtil;
import org.example.backend.service.greenmetric.SIService;
import org.example.backend.service.greenmetric.GreenMetricSummaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/greenmetric/si")
public class SIController {

    @Autowired private SIService siService;
    @Autowired private SIRepository siRepository;
    @Autowired private GreenMetricSummaryService summaryService;
    @Autowired private JwtUtil jwtUtil;

    // ✅ SI verilerini kaydeder, hesaplar ve summary günceller
    @PostMapping("/add")
    public SIEntity submitSIData(@RequestBody SIEntity entity, HttpServletRequest request) {
        // Token'dan userId çıkar
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        entity.setUserId(userId);

        // ✅ Kullanıcıya ait testNumber belirlenir
        SIEntity lastTest = siRepository.findTopByUserIdOrderByTestNumberDesc(userId);
        int nextTestNumber = lastTest == null ? 1 : lastTest.getTestNumber() + 1;
        entity.setTestNumber(nextTestNumber);

        // Hesaplamaları yap
        siService.calculateDerivedFields(entity);
        siService.calculateFinalCategoryScore(entity);

        // Veritabanına kaydet
        SIEntity saved = siRepository.save(entity);

        // ✅ Summary güncellenir
        summaryService.updateCategoryScore("SI", saved.getTestNumber(), saved.getFinalCategoryScore(), userId);

        return saved;
    }

    // ✅ Belirli bir kullanıcıya ait belirli test verisini getir
    @GetMapping("/{testNumber}")
    public SIEntity getSIDataByUserAndTestNumber(@PathVariable Integer testNumber, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        return siRepository.findByUserIdAndTestNumber(userId, testNumber);
    }

}
