package com.assignment.dataentry.util;

import com.assignment.dataentry.entity.AdminUser;
import com.assignment.dataentry.repository.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.jspecify.annotations.NonNull;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Slf4j
@Configuration
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String @NonNull ... args) {

        log.info("Starting application data initialization");

        if (adminUserRepository.count() == 0) {

            AdminUser admin = new AdminUser();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin@123"));

            adminUserRepository.save(admin);

            log.info("Admin user created successfully with username: admin");
        } else {
            log.info("Admin user already exists, skipping creation");
        }

        log.info("Application data initialization completed");
    }
}
