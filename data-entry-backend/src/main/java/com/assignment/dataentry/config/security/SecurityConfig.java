package com.assignment.dataentry.config.security;

import com.assignment.dataentry.repository.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.core.userdetails.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.*;

import java.util.List;

@Slf4j
@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final AdminUserRepository adminUserRepository;

    // ---------------- USER DETAILS ----------------
    @Bean
    public UserDetailsService userDetailsService() {
        log.info("Initializing UserDetailsService bean");
        return username -> {
            log.debug("Loading user details for username: {}", username);
            return adminUserRepository.findByUsername(username)
                    .map(admin -> {
                        log.debug("User found | username={}", admin.getUsername());
                        return User.withUsername(admin.getUsername())
                                .password(admin.getPassword())
                                .roles("ADMIN")
                                .build();
                    })
                    .orElseThrow(() -> {
                        log.warn("User not found | username={}", username);
                        return new UsernameNotFoundException("Admin not found");
                    });
        };
    }

    // ---------------- PASSWORD ENCODER ----------------
    @Bean
    public PasswordEncoder passwordEncoder() {
        log.info("Initializing PasswordEncoder bean (BCrypt)");
        return new BCryptPasswordEncoder();
    }

    // ---------------- CORS CONFIG ----------------
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        log.info("Initializing CORS configuration | allowedOrigin=http://localhost:3000");

        CorsConfiguration config = new CorsConfiguration();

        // React frontend origin
        config.setAllowedOrigins(List.of("http://localhost:3000"));

        // Allowed HTTP methods
        config.setAllowedMethods(List.of(
                "GET", "POST", "PUT", "DELETE", "OPTIONS"
        ));

        // Allowed headers
        config.setAllowedHeaders(List.of("*"));

        // REQUIRED for Basic Auth
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        log.debug("CORS configuration registered for all paths");
        return source;
    }

    // ---------------- SECURITY FILTER CHAIN ----------------
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        log.info("Configuring SecurityFilterChain | CORS enabled | CSRF disabled | Basic Auth enabled");

        http
                .cors(Customizer.withDefaults())   // ✅ ENABLE CORS
                .csrf(AbstractHttpConfigurer::disable)
                .authorizeHttpRequests(auth -> auth
                        .anyRequest().authenticated()
                )
                .httpBasic(Customizer.withDefaults());

        log.debug("SecurityFilterChain configured successfully");
        return http.build();
    }
}
