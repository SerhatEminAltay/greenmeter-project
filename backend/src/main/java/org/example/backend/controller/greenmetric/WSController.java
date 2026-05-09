package org.example.backend.controller.greenmetric;

import jakarta.servlet.http.HttpServletRequest;
import org.example.backend.entity.greenmetric.WSEntity;
import org.example.backend.repository.greenmetric.WSRepository;
import org.example.backend.service.auth.JwtUtil;
import org.example.backend.service.greenmetric.WSService;
import org.example.backend.service.greenmetric.GreenMetricSummaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/greenmetric/ws")
public class WSController {

    @Autowired private WSService wsService;
    @Autowired private WSRepository wsRepository;
    @Autowired private GreenMetricSummaryService summaryService;
    @Autowired private JwtUtil jwtUtil;

    // ✅ WS verisini kaydeder, hesaplar ve summary günceller
    @PostMapping("/add")
    public WSEntity submitWSData(@RequestBody WSEntity entity, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        entity.setUserId(userId);

        // ✅ testNumber belirlenir
        WSEntity lastTest = wsRepository.findTopByUserIdOrderByTestNumberDesc(userId);
        int nextTestNumber = lastTest == null ? 1 : lastTest.getTestNumber() + 1;
        entity.setTestNumber(nextTestNumber);

        // Hesaplamalar
        wsService.calculateDerivedFields(entity);
        wsService.calculateFinalCategoryScore(entity);

        // Kaydet
        WSEntity saved = wsRepository.save(entity);

        // ✅ Summary güncelle
        summaryService.updateCategoryScore("WS", saved.getTestNumber(), saved.getFinalCategoryScore(), userId);

        return saved;
    }

    // ✅ Belirli kullanıcıya ait belirli test verisini getir
    @GetMapping("/{testNumber}")
    public WSEntity getWSDataByUserAndTestNumber(@PathVariable Integer testNumber, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        return wsRepository.findByUserIdAndTestNumber(userId, testNumber);
    }
}
