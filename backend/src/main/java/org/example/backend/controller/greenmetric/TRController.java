package org.example.backend.controller.greenmetric;

import jakarta.servlet.http.HttpServletRequest;
import org.example.backend.entity.greenmetric.TREntity;
import org.example.backend.repository.greenmetric.TRRepository;
import org.example.backend.service.auth.JwtUtil;
import org.example.backend.service.greenmetric.TRService;
import org.example.backend.service.greenmetric.GreenMetricSummaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/greenmetric/tr")
public class TRController {

    @Autowired private TRService trService;
    @Autowired private TRRepository trRepository;
    @Autowired private GreenMetricSummaryService summaryService;
    @Autowired private JwtUtil jwtUtil;

    // ✅ TR verilerini kaydeder, hesaplar ve summary günceller
    @PostMapping("/add")
    public TREntity submitTRData(@RequestBody TREntity entity, HttpServletRequest request) {
        // Token'dan userId çıkar
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        entity.setUserId(userId);

        // ✅ Kullanıcıya ait testNumber belirlenir
        TREntity lastTest = trRepository.findTopByUserIdOrderByTestNumberDesc(userId);
        int nextTestNumber = lastTest == null ? 1 : lastTest.getTestNumber() + 1;
        entity.setTestNumber(nextTestNumber);

        // Hesaplamaları yap
        trService.calculateDerivedFields(entity);
        trService.calculateFinalCategoryScore(entity);

        // Veritabanına kaydet
        TREntity saved = trRepository.save(entity);

        // ✅ Summary güncellenir
        summaryService.updateCategoryScore("TR", saved.getTestNumber(), saved.getFinalCategoryScore(), userId);

        return saved;
    }

    // ✅ Belirli bir kullanıcıya ait belirli test verisini getir
    @GetMapping("/{testNumber}")
    public TREntity getTRDataByUserAndTestNumber(@PathVariable Integer testNumber, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        return trRepository.findByUserIdAndTestNumber(userId, testNumber);
    }
}
