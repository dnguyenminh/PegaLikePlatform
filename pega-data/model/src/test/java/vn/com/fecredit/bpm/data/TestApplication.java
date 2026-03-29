package vn.com.fecredit.bpm.data;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
public class TestApplication {
    public static void main(String[] args) {
        SpringApplication.run(TestApplication.class, args);
    }

    /**
     * Enable JPA repositories, entity scan and component scan only when running
     * integration tests that activate the 'test' profile. This prevents @WebMvcTest
     * slice tests from picking up full JPA wiring.
     */
    @Profile("test")
    @Configuration
    @EntityScan(basePackages = "vn.com.fecredit.bpm")
    @ComponentScan(basePackages = "vn.com.fecredit.bpm")
    @EnableJpaRepositories(basePackages = "vn.com.fecredit.bpm")
    static class JpaTestConfig {
    }
}
