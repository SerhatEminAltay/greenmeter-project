package org.example.backend.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.example.backend.entity.CarbonCalculationEntity;
import org.example.backend.service.CarbonCalculationService;
import org.example.backend.service.auth.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/carbon")
public class CarbonCalculationController {

    @Autowired private CarbonCalculationService service;
    @Autowired private JwtUtil jwtUtil;

    @PostMapping("/add")
    public CarbonCalculationEntity addCarbonCalculation(
            @RequestBody CarbonCalculationEntity calculation,
            HttpServletRequest request) {
        // LEED ile aynı JWT yöntemi
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        calculation.setUserId(userId);
        return service.calculateEmissions(calculation);
    }

    @GetMapping("/{testNumber}")
    public CarbonCalculationEntity getCarbonCalculation(
            @PathVariable Integer testNumber,
            HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        return service.getCarbonCalculation(userId, testNumber);
    }

    @GetMapping("/all")
    public List<CarbonCalculationEntity> getAllCarbonTests(HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        return service.getAllByUserId(userId);
    }
}