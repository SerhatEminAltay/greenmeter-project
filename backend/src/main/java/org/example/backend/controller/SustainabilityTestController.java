package org.example.backend.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.example.backend.entity.SustainabilityTestEntity;
import org.example.backend.service.SustainabilityTestService;
import org.example.backend.service.auth.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/sustainability")
public class SustainabilityTestController {

    @Autowired private SustainabilityTestService testService;
    @Autowired private JwtUtil jwtUtil;

    // ✅ Test kaydı yapılır, hesaplama ve testNumber verilir
    @PostMapping("/add")
    public SustainabilityTestEntity submitTest(@RequestBody SustainabilityTestEntity testEntity,
                                               HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        testEntity.setUserId(userId.intValue());

        return testService.calculateAndSaveWithTestNumber(testEntity);
    }

    // ✅ Belirli kullanıcıya ait test verisi alınır
    @GetMapping("/{testNumber}")
    public SustainabilityTestEntity getTestResult(@PathVariable int testNumber, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);

        return testService.getByUserIdAndTestNumber(userId, testNumber);
    }

    @GetMapping("/all")
    public List<SustainabilityTestEntity> getAllTests(HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        return testService.getAllByUserId(userId);
    }
}

