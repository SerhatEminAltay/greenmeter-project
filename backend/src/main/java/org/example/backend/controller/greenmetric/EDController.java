package org.example.backend.controller.greenmetric;

import jakarta.servlet.http.HttpServletRequest;
import org.example.backend.entity.greenmetric.EDEntity;
import org.example.backend.repository.greenmetric.EDRepository;
import org.example.backend.service.auth.JwtUtil;
import org.example.backend.service.greenmetric.EDService;
import org.example.backend.service.greenmetric.GreenMetricSummaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/greenmetric/ed")
public class EDController {

    @Autowired private EDService edService;
    @Autowired private EDRepository edRepository;
    @Autowired private GreenMetricSummaryService summaryService;
    @Autowired private JwtUtil jwtUtil;

    @PostMapping("/add")
    public EDEntity submitEDData(@RequestBody EDEntity entity, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        entity.setUserId(userId);

        // En son testNumber'ı bul ve bir artır
        EDEntity latest = edRepository.findTopByUserIdOrderByTestNumberDesc(userId);
        int nextTestNumber = (latest != null) ? latest.getTestNumber() + 1 : 1;
        entity.setTestNumber(nextTestNumber);

        edService.calculateDerivedFields(entity);
        edService.calculateFinalCategoryScore(entity);
        EDEntity saved = edRepository.save(entity);

        summaryService.updateCategoryScore("ED", saved.getTestNumber(), saved.getFinalCategoryScore(), userId);

        return saved;
    }

    // ✅ Giriş yapan kullanıcı, kendi `testnumber`'lı test verisini alır
    @GetMapping("/{testNumber}")
    public EDEntity getEDDataByUserAndTestNumber(@PathVariable Integer testNumber, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        return edRepository.findByUserIdAndTestNumber(userId, testNumber);
    }

}
