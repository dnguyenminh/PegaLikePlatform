package vn.com.fecredit.bpm.security.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import vn.com.fecredit.bpm.security.config.JwtProperties;

import java.util.List;

import static org.assertj.core.api.Assertions.*;

/**
 * Unit tests for {@link JwtService}.
 * Validates RS256 JWT generation, parsing, and claim extraction.
 */
class JwtServiceTest {

    private JwtService jwtService;

    @BeforeEach
    void setUp() {
        jwtService = new JwtService(new JwtProperties(15, 8));
        jwtService.init();
    }

    @Test
    void generateAccessToken_containsAllRequiredClaims() {
        String token = jwtService.generateAccessToken(
                "operator001",
                "tenant-uuid-123",
                List.of("CaseWorker", "Manager"),
                "OPERATOR",
                "LoanApp:Workers",
                List.of("LoanApp:01.02")
        );

        Claims claims = jwtService.validateAndParse(token);

        assertThat(claims.getSubject()).isEqualTo("operator001");
        assertThat(claims.get("tenantId", String.class)).isEqualTo("tenant-uuid-123");
        assertThat(claims.get("roles", List.class)).containsExactly("CaseWorker", "Manager");
        assertThat(claims.get("defaultPortal", String.class)).isEqualTo("OPERATOR");
        assertThat(claims.get("accessGroup", String.class)).isEqualTo("LoanApp:Workers");
        assertThat(claims.get("rulesets", List.class)).containsExactly("LoanApp:01.02");
        assertThat(claims.getExpiration()).isNotNull();
        assertThat(claims.getIssuedAt()).isNotNull();
    }

    @Test
    void generateRefreshToken_containsTypeClaimAndSubject() {
        String token = jwtService.generateRefreshToken("operator001");

        Claims claims = jwtService.validateAndParse(token);

        assertThat(claims.getSubject()).isEqualTo("operator001");
        assertThat(claims.get("type", String.class)).isEqualTo("refresh");
    }

    @Test
    void isRefreshToken_trueForRefreshToken() {
        String refreshToken = jwtService.generateRefreshToken("op1");
        assertThat(jwtService.isRefreshToken(refreshToken)).isTrue();
    }

    @Test
    void isRefreshToken_falseForAccessToken() {
        String accessToken = jwtService.generateAccessToken(
                "op1", "t1", List.of("Role1"), "STUDIO", "AG1", List.of());
        assertThat(jwtService.isRefreshToken(accessToken)).isFalse();
    }

    @Test
    void extractSubject_returnsOperatorId() {
        String token = jwtService.generateAccessToken(
                "admin01", "t1", List.of(), "STUDIO", "AG1", List.of());
        assertThat(jwtService.extractSubject(token)).isEqualTo("admin01");
    }

    @Test
    void validateAndParse_rejectsInvalidToken() {
        assertThatThrownBy(() -> jwtService.validateAndParse("invalid.token.here"))
                .isInstanceOf(Exception.class);
    }

    @Test
    void validateAndParse_rejectsTokenSignedWithDifferentKey() {
        // Create a second JwtService with different keys
        JwtService otherService = new JwtService(new JwtProperties(15, 8));
        otherService.init();

        String token = otherService.generateAccessToken(
                "op1", "t1", List.of(), "STUDIO", "AG1", List.of());

        // Validating with original service should fail (different public key)
        assertThatThrownBy(() -> jwtService.validateAndParse(token))
                .isInstanceOf(Exception.class);
    }

    @Test
    void generateAccessToken_expirationMatchesConfig() {
        JwtService shortLived = new JwtService(new JwtProperties(1, 1));
        shortLived.init();

        String token = shortLived.generateAccessToken(
                "op1", "t1", List.of(), "OPERATOR", "AG1", List.of());
        Claims claims = shortLived.validateAndParse(token);

        long diffSeconds = (claims.getExpiration().getTime() - claims.getIssuedAt().getTime()) / 1000;
        assertThat(diffSeconds).isBetween(55L, 65L); // ~60 seconds (1 minute)
    }

    @Test
    void getAccessTokenExpirationSeconds_returnsCorrectValue() {
        assertThat(jwtService.getAccessTokenExpirationSeconds()).isEqualTo(900L); // 15 * 60
    }
}
