
package com.luxesalon.backend;

import com.luxesalon.backend.entity.User;
import com.luxesalon.backend.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminUserInitializer {

    @Bean
    CommandLineRunner createAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {
            if (!userRepository.existsByEmail("admin@luxesalon.com")) {

                User admin = new User(
                    "Admin",
                    "admin@luxesalon.com",
                    passwordEncoder.encode("Admin@123"),
                    "ADMIN"
                );

                userRepository.save(admin);
                System.out.println("Admin account created successfully!");
            }
        };
    }
}
