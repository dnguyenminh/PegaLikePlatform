package vn.com.fecredit.bpm.app.e2e;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfSystemProperty;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * End-to-End Test for Authentication API.
 * Verifies that the AuthController correctly bridges to SecurityEngine
 * and returns valid JWT tokens after DataInitializer seeds the admin user.
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("dev") // Use dev profile with H2 and DataInitializer
@EnabledIfSystemProperty(named = "spring.profiles.active", matches = ".*integration.*")
public class AuthE2ETest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @DisplayName("Should successfully login with default admin credentials")
    public void shouldLoginSuccessfully() throws Exception {
        Map<String, String> loginRequest = Map.of(
                "username", "admin",
                "password", "password123"
        );

        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.accessToken", notNullValue()))
                .andExpect(jsonPath("$.refreshToken", notNullValue()))
                .andExpect(jsonPath("$.user.operatorId", is("admin")))
                .andExpect(jsonPath("$.user.fullName", containsString("Administrator")))
                .andExpect(jsonPath("$.tenantId", is("default")));
    }

    @Test
    @DisplayName("Should fail login with invalid credentials")
    public void shouldFailLoginWithInvalidCredentials() throws Exception {
        Map<String, String> loginRequest = Map.of(
                "username", "admin",
                "password", "wrongpassword"
        );

        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginRequest)))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.error", is("Invalid credentials")));
    }

    @Test
    @DisplayName("Should fail login with non-existent user")
    public void shouldFailLoginWithNonExistentUser() throws Exception {
        Map<String, String> loginRequest = Map.of(
                "username", "nonexistent",
                "password", "password123"
        );

        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginRequest)))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.error", is("Invalid credentials")));
    }
}
