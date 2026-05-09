    package org.example.backend.controller.greenmetric;

    import jakarta.servlet.http.HttpServletRequest;
    import org.example.backend.entity.greenmetric.ECEntity;
    import org.example.backend.repository.greenmetric.ECRepository;
    import org.example.backend.service.auth.JwtUtil;
    import org.example.backend.service.greenmetric.ECService;
    import org.example.backend.service.greenmetric.GreenMetricSummaryService;
    import org.springframework.beans.factory.annotation.Autowired;
    import org.springframework.web.bind.annotation.*;

    @RestController
    @RequestMapping("/api/greenmetric/ec")
    public class ECController {

        @Autowired private ECService ecService;
        @Autowired private ECRepository ecRepository;
        @Autowired private GreenMetricSummaryService summaryService;
        @Autowired private JwtUtil jwtUtil;

        // ✅ Kullanıcıdan gelen veriyi işleyip, hesaplamaları yapıp veritabanına kaydeder
        @PostMapping("/add")
        public ECEntity submitECData(@RequestBody ECEntity entity, HttpServletRequest request) {
            String token = request.getHeader("Authorization").substring(7);
            Long userId = jwtUtil.extractUserId(token);
            entity.setUserId(userId);

            // ✅ Otomatik testNumber ata
            ECEntity latest = ecRepository.findTopByUserIdOrderByTestNumberDesc(userId);
            int nextTestNumber = (latest == null) ? 1 : latest.getTestNumber() + 1;
            entity.setTestNumber(nextTestNumber);

            ecService.calculateDerivedFields(entity);
            ecService.calculateFinalCategoryScore(entity);

            ECEntity saved = ecRepository.save(entity);
            summaryService.updateCategoryScore("EC", saved.getTestNumber(), saved.getFinalCategoryScore(), userId);

            return saved;
        }


        // ✅ Giriş yapan kullanıcı, kendi `testnumber`'lı test verisini alır
        @GetMapping("/{testNumber}")
        public ECEntity getECDataByUserAndTestNumber(@PathVariable Integer testNumber, HttpServletRequest request) {
            String token = request.getHeader("Authorization").substring(7);
            Long userId = jwtUtil.extractUserId(token);
            return ecRepository.findByUserIdAndTestNumber(userId, testNumber);
        }
    }