package org.example.backend.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.example.backend.entity.LeedEntity;
import org.example.backend.service.LeedService;
import org.example.backend.service.auth.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/leed")
public class LeedController {

    @Autowired private LeedService leedService;
    @Autowired private JwtUtil jwtUtil;

    // ✅ LEED testi oluşturur ve hesaplar
    @PostMapping("/add")
    public LeedEntity addLeedCalculation(@RequestBody LeedEntity leedEntity, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        leedEntity.setUserId(userId);

        return leedService.calculateAndSaveWithTestNumber(leedEntity);
    }

    // ✅ Belirli kullanıcıya ait belirli test numarasındaki veriyi getir
    @GetMapping("/{testNumber}")
    public LeedEntity getLeedCalculation(@PathVariable Integer testNumber, HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);

        return leedService.getByUserIdAndTestNumber(userId, testNumber);
    }

    @GetMapping("/all")
    public List<LeedEntity> getAllLeedTests(HttpServletRequest request) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);
        return leedService.getAllByUserId(userId);
    }
}
