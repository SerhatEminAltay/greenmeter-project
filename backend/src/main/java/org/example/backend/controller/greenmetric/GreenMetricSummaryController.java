package org.example.backend.controller.greenmetric;

import jakarta.servlet.http.HttpServletRequest;
import org.example.backend.entity.greenmetric.GreenMetricSummaryEntity;
import org.example.backend.repository.greenmetric.GreenMetricSummaryRepository;
import org.example.backend.service.greenmetric.GreenMetricSummaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/greenmetric/summary")
public class GreenMetricSummaryController {

    @Autowired private GreenMetricSummaryService summaryService;
    @Autowired private GreenMetricSummaryRepository summaryRepository;

    // ✅ Yeni bir summary testi başlatmak için testNumber hesaplanır ve yeni kayıt başlatılır
    @PostMapping("/start")
    public GreenMetricSummaryEntity startNewTest(HttpServletRequest request) {
        Long userId = (Long) request.getAttribute("userId");
        int latestTestNumber = summaryService.getLatestTestNumberForUser(userId);
        int nextTestNumber = latestTestNumber + 1;

        GreenMetricSummaryEntity entity = new GreenMetricSummaryEntity();
        entity.setUserId(userId);
        entity.setTestNumber(nextTestNumber);

        return summaryRepository.save(entity);
    }

    // ✅ Belirli kullanıcıya ait summary verisini getir
    @GetMapping("/{testNumber}")
    public ResponseEntity<GreenMetricSummaryEntity> getSummaryByTestNumber(@PathVariable Integer testNumber,
                                                                           HttpServletRequest request) {
        Long userId = (Long) request.getAttribute("userId");
        GreenMetricSummaryEntity summary = summaryService.getSummaryByUserAndTestNumber(userId, testNumber);

        if (summary == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(summary);
    }

    // ✅ Belirli kullanıcıya ait son oluşturulan testNumber bilgisini getir
    @GetMapping("/latest-test-number")
    public int getLatestTestNumber(HttpServletRequest request) {
        Long userId = (Long) request.getAttribute("userId");
        return summaryService.getLatestTestNumberForUser(userId);
    }

    @GetMapping("/all")
    public List<GreenMetricSummaryEntity> getAllGreenMetricTests(HttpServletRequest request) {
        Long userId = (Long) request.getAttribute("userId");
        return summaryService.getAllByUserId(userId);
    }
}
