package org.example.backend.controller.auth;

import jakarta.servlet.http.HttpServletRequest;
import org.example.backend.entity.auth.UserEntity;
import org.example.backend.repository.auth.UserRepository;
import org.example.backend.service.auth.AuthService;
import org.example.backend.service.auth.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;

    public AuthController(AuthService authService, JwtUtil jwtUtil, UserRepository userRepository) {
        this.authService = authService;
        this.jwtUtil = jwtUtil;
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody UserEntity user) {
        boolean result = authService.register(user);
        if (result) {
            return ResponseEntity.ok("Kayıt başarılı");
        } else {
            return ResponseEntity.badRequest().body("Bu e-posta zaten kayıtlı");
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        UserEntity user = authService.login(request.getEmail(), request.getPassword());
        if (user == null) {
            return ResponseEntity.status(401).body("E-posta veya şifre hatalı");
        }
        String token = jwtUtil.generateToken(user);
        return ResponseEntity.ok(new LoginResponse(token));
    }

    // ✅ YENİ: Kullanıcı bilgilerini döner
    @GetMapping("/me")
    public ResponseEntity<?> getMe(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body("Token bulunamadı");
        }
        String token = authHeader.substring(7);
        Long userId = jwtUtil.extractUserId(token);
        return userRepository.findById(userId)
                .map(user -> {
                    user.setPassword(null); // şifreyi dönme
                    return ResponseEntity.ok(user);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    static class LoginRequest {
        private String email;
        private String password;
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    static class LoginResponse {
        private String token;
        public LoginResponse(String token) { this.token = token; }
        public String getToken() { return token; }
    }
}