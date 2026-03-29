package vn.com.fecredit.bpm.data.repository.impl;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfSystemProperty;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@ActiveProfiles("test")
@EnabledIfSystemProperty(named = "spring.profiles.active", matches = ".*integration.*")
public class SqlDataRepositoryTest {

    @BeforeEach
    void setUp() {
    }

    @Test
    void contextLoads() {
    }
}
