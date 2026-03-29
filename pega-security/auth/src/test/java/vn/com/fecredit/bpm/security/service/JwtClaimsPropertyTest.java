package vn.com.fecredit.bpm.security.service;

import io.jsonwebtoken.Claims;
import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import vn.com.fecredit.bpm.security.config.JwtProperties;

import java.util.Date;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Test for JWT Token Required Claims.
 *
 * <p><b>Property 21: JWT Token Required Claims</b> — For any generated operatorId,
 * tenantId, roles list, and defaultPortal, the resulting JWT must contain all
 * required claims: {@code sub}, {@code tenantId}, {@code roles},
 * {@code defaultPortal}, {@code exp}.
 *
 * <p><b>Validates: Requirements E6.4</b>
 */
class JwtClaimsPropertyTest {

    private final JwtService jwtService;

    JwtClaimsPropertyTest() {
        jwtService = new JwtService(new JwtProperties(15, 8));
        jwtService.init();
    }

    /**
     * Property 21: For any valid inputs, the generated JWT access token must
     * contain all five required claims: sub, tenantId, roles, defaultPortal, exp.
     *
     * <p><b>Validates: Requirements E6.4</b>
     */
    @Property(tries = 100)
    @Label("P21: JWT token contains all required claims (sub, tenantId, roles, defaultPortal, exp)")
    void jwtToken_containsAllRequiredClaims(
            @ForAll @AlphaChars @StringLength(min = 1, max = 50) String operatorId,
            @ForAll @AlphaChars @StringLength(min = 1, max = 50) String tenantId,
            @ForAll("rolesList") List<String> roles,
            @ForAll("portalValues") String defaultPortal
    ) {
        // Arrange
        String accessGroup = "TestGroup:Workers";
        List<String> rulesets = List.of("App:01.01");

        // Act
        String token = jwtService.generateAccessToken(
                operatorId, tenantId, roles, defaultPortal, accessGroup, rulesets);
        Claims claims = jwtService.validateAndParse(token);

        // Assert: all 5 required claims must be present
        assertThat(claims.getSubject())
                .as("sub claim must equal operatorId")
                .isEqualTo(operatorId);

        assertThat(claims.get("tenantId", String.class))
                .as("tenantId claim must be present and equal input")
                .isEqualTo(tenantId);

        assertThat(claims.get("roles"))
                .as("roles claim must be present and equal input list")
                .isNotNull();
        @SuppressWarnings("unchecked")
        List<String> claimRoles = (List<String>) claims.get("roles");
        assertThat(claimRoles).containsExactlyElementsOf(roles);

        assertThat(claims.get("defaultPortal", String.class))
                .as("defaultPortal claim must be present and equal input")
                .isEqualTo(defaultPortal);

        assertThat(claims.getExpiration())
                .as("exp claim must be present and in the future")
                .isNotNull()
                .isAfter(new Date());
    }

    /**
     * Property 21b: sub claim must never be null or empty for any generated token.
     *
     * <p><b>Validates: Requirements E6.4</b>
     */
    @Property(tries = 100)
    @Label("P21b: sub claim is never null or empty")
    void jwtToken_subClaimNeverNullOrEmpty(
            @ForAll @AlphaChars @StringLength(min = 1, max = 80) String operatorId
    ) {
        String token = jwtService.generateAccessToken(
                operatorId, "tenant1", List.of("Role1"), "OPERATOR", "AG1", List.of());
        Claims claims = jwtService.validateAndParse(token);

        assertThat(claims.getSubject())
                .as("sub claim must not be null or blank")
                .isNotNull()
                .isNotBlank();
    }

    /**
     * Property 21c: exp claim must always be after the current time (token not already expired).
     *
     * <p><b>Validates: Requirements E6.4</b>
     */
    @Property(tries = 100)
    @Label("P21c: exp claim is always in the future")
    void jwtToken_expClaimAlwaysInFuture(
            @ForAll @AlphaChars @StringLength(min = 1, max = 30) String operatorId,
            @ForAll @AlphaChars @StringLength(min = 1, max = 30) String tenantId
    ) {
        String token = jwtService.generateAccessToken(
                operatorId, tenantId, List.of("Worker"), "STUDIO", "AG1", List.of());
        Claims claims = jwtService.validateAndParse(token);

        assertThat(claims.getExpiration())
                .as("exp must be in the future")
                .isAfter(new Date());
    }

    // ── Providers ───────────────────────────────────────────────────────

    @Provide
    Arbitrary<List<String>> rolesList() {
        Arbitrary<String> role = Arbitraries.of(
                "CaseWorker", "Manager", "Supervisor", "Admin",
                "Reviewer", "Analyst", "Developer", "Architect");
        return role.list().ofMinSize(1).ofMaxSize(5).uniqueElements();
    }

    @Provide
    Arbitrary<String> portalValues() {
        return Arbitraries.of("STUDIO", "OPERATOR");
    }
}
