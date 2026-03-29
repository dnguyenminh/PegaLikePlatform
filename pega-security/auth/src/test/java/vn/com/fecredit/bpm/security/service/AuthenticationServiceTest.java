package vn.com.fecredit.bpm.security.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import vn.com.fecredit.bpm.security.api.dto.LoginRequest;
import vn.com.fecredit.bpm.security.api.dto.LoginResponse;
import vn.com.fecredit.bpm.security.api.dto.RefreshRequest;
import vn.com.fecredit.bpm.security.api.dto.RefreshResponse;
import vn.com.fecredit.bpm.security.config.JwtProperties;
import vn.com.fecredit.bpm.security.domain.AccessGroup;
import vn.com.fecredit.bpm.security.domain.AccessRole;
import vn.com.fecredit.bpm.security.domain.Operator;
import vn.com.fecredit.bpm.security.repository.OperatorRepository;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.Optional;
import java.util.Set;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for {@link AuthenticationService}.
 * Tests login and refresh flows with mocked dependencies.
 */
@ExtendWith(MockitoExtension.class)
class AuthenticationServiceTest {

    @Mock
    private OperatorRepository operatorRepository;

    private JwtService jwtService;
    private PasswordEncoder passwordEncoder;
    private AuthenticationService authService;

    @BeforeEach
    void setUp() {
        passwordEncoder = new BCryptPasswordEncoder();
        jwtService = new JwtService(new JwtProperties(15, 8));
        jwtService.init();
        authService = new AuthenticationService(operatorRepository, jwtService, passwordEncoder);
    }

    @Test
    void login_success_returnsTokensAndRedirect() {
        Operator operator = buildOperator("op1", "secret123", "OPERATOR");
        when(operatorRepository.findByOperatorId("op1")).thenReturn(Optional.of(operator));

        LoginResponse response = authService.login(new LoginRequest("op1", "secret123"));

        assertThat(response.token()).isNotBlank();
        assertThat(response.refreshToken()).isNotBlank();
        assertThat(response.operatorId()).isEqualTo("op1");
        assertThat(response.defaultPortal()).isEqualTo("OPERATOR");
        assertThat(response.redirectTo()).isEqualTo("/portal");
        assertThat(response.expiresIn()).isEqualTo(900L);
    }

    @Test
    void login_studioUser_redirectsToStudio() {
        Operator operator = buildOperator("dev1", "pass", "STUDIO");
        when(operatorRepository.findByOperatorId("dev1")).thenReturn(Optional.of(operator));

        LoginResponse response = authService.login(new LoginRequest("dev1", "pass"));

        assertThat(response.defaultPortal()).isEqualTo("STUDIO");
        assertThat(response.redirectTo()).isEqualTo("/studio");
    }

    @Test
    void login_invalidOperatorId_throwsBadCredentials() {
        when(operatorRepository.findByOperatorId("unknown")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> authService.login(new LoginRequest("unknown", "pass")))
                .isInstanceOf(BadCredentialsException.class)
                .hasMessage("Invalid credentials");
    }

    @Test
    void login_wrongPassword_throwsBadCredentials() {
        Operator operator = buildOperator("op1", "correct", "OPERATOR");
        when(operatorRepository.findByOperatorId("op1")).thenReturn(Optional.of(operator));

        assertThatThrownBy(() -> authService.login(new LoginRequest("op1", "wrong")))
                .isInstanceOf(BadCredentialsException.class)
                .hasMessage("Invalid credentials");
    }

    @Test
    void login_disabledAccount_throwsBadCredentials() {
        Operator operator = buildOperator("op1", "pass", "OPERATOR");
        operator.setActive(false);
        when(operatorRepository.findByOperatorId("op1")).thenReturn(Optional.of(operator));

        assertThatThrownBy(() -> authService.login(new LoginRequest("op1", "pass")))
                .isInstanceOf(BadCredentialsException.class)
                .hasMessage("Account is disabled");
    }

    @Test
    void refresh_success_returnsNewTokenPair() {
        Operator operator = buildOperator("op1", "pass", "OPERATOR");
        when(operatorRepository.findByOperatorId("op1")).thenReturn(Optional.of(operator));

        String refreshToken = jwtService.generateRefreshToken("op1");
        RefreshResponse response = authService.refresh(new RefreshRequest(refreshToken));

        assertThat(response.token()).isNotBlank();
        assertThat(response.refreshToken()).isNotBlank();
        assertThat(response.expiresIn()).isEqualTo(900L);
        // New tokens should be different from the original refresh token
        assertThat(response.refreshToken()).isNotEqualTo(refreshToken);
    }

    @Test
    void refresh_withAccessToken_throwsBadCredentials() {
        String accessToken = jwtService.generateAccessToken(
                "op1", "t1", java.util.List.of(), "OPERATOR", "AG1", java.util.List.of());

        assertThatThrownBy(() -> authService.refresh(new RefreshRequest(accessToken)))
                .isInstanceOf(BadCredentialsException.class)
                .hasMessage("Not a refresh token");
    }

    @Test
    void refresh_invalidToken_throwsBadCredentials() {
        assertThatThrownBy(() -> authService.refresh(new RefreshRequest("invalid.token")))
                .isInstanceOf(BadCredentialsException.class);
    }

    @Test
    void refresh_disabledAccount_throwsBadCredentials() {
        Operator operator = buildOperator("op1", "pass", "OPERATOR");
        operator.setActive(false);
        when(operatorRepository.findByOperatorId("op1")).thenReturn(Optional.of(operator));

        String refreshToken = jwtService.generateRefreshToken("op1");

        assertThatThrownBy(() -> authService.refresh(new RefreshRequest(refreshToken)))
                .isInstanceOf(BadCredentialsException.class)
                .hasMessage("Account is disabled");
    }

    @Test
    void login_jwtContainsCorrectClaims() {
        Operator operator = buildOperator("op1", "pass", "STUDIO");
        when(operatorRepository.findByOperatorId("op1")).thenReturn(Optional.of(operator));

        LoginResponse response = authService.login(new LoginRequest("op1", "pass"));

        // Verify the JWT contains the expected claims
        var claims = jwtService.validateAndParse(response.token());
        assertThat(claims.getSubject()).isEqualTo("op1");
        assertThat(claims.get("defaultPortal", String.class)).isEqualTo("STUDIO");
        assertThat(claims.get("roles", java.util.List.class)).containsExactly("Developer");
        assertThat(claims.get("accessGroup", String.class)).isEqualTo("TestGroup");
        assertThat(claims.get("rulesets", java.util.List.class)).containsExactly("Pega-Security:01-01-01");
    }

    // ── Helpers ──────────────────────────────────────────────────────────

    private Operator buildOperator(String operatorId, String rawPassword, String portal) {
        AccessRole role = AccessRole.builder()
                .id("role-1")
                .roleName("Developer")
                .build();

        UIModule.PortalType portalType = "STUDIO".equals(portal)
                ? UIModule.PortalType.STUDIO
                : UIModule.PortalType.OPERATOR;

        AccessGroup ag = AccessGroup.builder()
                .id("ag-1")
                .groupName("TestGroup")
                .defaultPortal(portalType)
                .roles(Set.of(role))
                .build();

        return Operator.builder()
                .operatorId(operatorId)
                .password(passwordEncoder.encode(rawPassword))
                .accessGroup(ag)
                .isActive(true)
                .rulesetName("Pega-Security")
                .rulesetVersion("01-01-01")
                .build();
    }
}
