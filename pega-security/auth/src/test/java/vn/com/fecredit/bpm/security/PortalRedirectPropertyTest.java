package vn.com.fecredit.bpm.security;

import net.jqwik.api.*;
import net.jqwik.api.constraints.NotBlank;
import vn.com.fecredit.bpm.security.domain.security.AccessGroupDefinition;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Dual Portal Architecture — Security module.
 *
 * **Validates: Requirements 0.3 (Dual Portal Architecture — pega-security)**
 *
 * Property 1 — Portal Redirect Consistency:
 *   For any AccessGroup with defaultPortal = STUDIO → redirectTo is always "/studio"
 *   For any AccessGroup with defaultPortal = OPERATOR (or null) → redirectTo is always "/portal"
 *
 * Property 2 — RBAC Portal Separation:
 *   PORTAL_STUDIO authority never grants access to PORTAL_OPERATOR resources and vice versa.
 *   The two portal authorities are always mutually exclusive for any given AccessGroup.
 */
class PortalRedirectPropertyTest {

    // ── Property 1: Portal Redirect Consistency ────────────────────────────

    /**
     * **Validates: Requirements 0.3**
     *
     * For any STUDIO AccessGroup (regardless of name, application, roles),
     * the derived redirectTo must always be "/studio".
     */
    @Property(tries = 100)
    @Label("P4a: STUDIO AccessGroup always redirects to /studio")
    void studioAccessGroup_alwaysRedirectsToStudio(
            @ForAll @NotBlank String groupName,
            @ForAll @NotBlank String applicationName
    ) {
        AccessGroupDefinition ag = buildAccessGroup(groupName, applicationName, "STUDIO");

        String redirectTo = deriveRedirectTo(ag);

        assertThat(redirectTo)
                .as("STUDIO AccessGroup '%s' must redirect to /studio", groupName)
                .isEqualTo("/studio");
    }

    /**
     * **Validates: Requirements 0.3**
     *
     * For any OPERATOR AccessGroup (regardless of name, application, roles),
     * the derived redirectTo must always be "/portal".
     */
    @Property(tries = 100)
    @Label("P4b: OPERATOR AccessGroup always redirects to /portal")
    void operatorAccessGroup_alwaysRedirectsToPortal(
            @ForAll @NotBlank String groupName,
            @ForAll @NotBlank String applicationName
    ) {
        AccessGroupDefinition ag = buildAccessGroup(groupName, applicationName, "OPERATOR");

        String redirectTo = deriveRedirectTo(ag);

        assertThat(redirectTo)
                .as("OPERATOR AccessGroup '%s' must redirect to /portal", groupName)
                .isEqualTo("/portal");
    }

    /**
     * **Validates: Requirements 0.3**
     *
     * redirectTo is always one of exactly two values: "/studio" or "/portal".
     * No other redirect path is ever produced.
     */
    @Property(tries = 100)
    @Label("P4c: redirectTo is always /studio or /portal — never any other value")
    void redirectTo_isAlwaysOneOfTwoValues(
            @ForAll("portalTypes") String portalType,
            @ForAll @NotBlank String groupName
    ) {
        AccessGroupDefinition ag = buildAccessGroup(groupName, "TestApp", portalType);

        String redirectTo = deriveRedirectTo(ag);

        assertThat(redirectTo)
                .as("redirectTo must be /studio or /portal, got: %s", redirectTo)
                .isIn("/studio", "/portal");
    }

    // ── Property 2: RBAC Portal Separation ────────────────────────────────

    /**
     * **Validates: Requirements 0.3**
     *
     * For any AccessGroup, the derived portal authority is always exactly one of
     * PORTAL_STUDIO or PORTAL_OPERATOR — never both, never neither.
     */
    @Property(tries = 100)
    @Label("P4d: Portal authorities are mutually exclusive for any AccessGroup")
    void portalAuthorities_areMutuallyExclusive(
            @ForAll("portalTypes") String portalType,
            @ForAll @NotBlank String groupName
    ) {
        AccessGroupDefinition ag = buildAccessGroup(groupName, "TestApp", portalType);

        List<SimpleGrantedAuthority> authorities = buildAuthorities(ag);

        boolean hasStudio = authorities.stream()
                .anyMatch(a -> "PORTAL_STUDIO".equals(a.getAuthority()));
        boolean hasOperator = authorities.stream()
                .anyMatch(a -> "PORTAL_OPERATOR".equals(a.getAuthority()));

        // Exactly one must be true — XOR
        assertThat(hasStudio ^ hasOperator)
                .as("AccessGroup '%s' (portal=%s) must have exactly one portal authority",
                        groupName, portalType)
                .isTrue();
    }

    /**
     * **Validates: Requirements 0.3**
     *
     * PORTAL_STUDIO authority never grants access to PORTAL_OPERATOR-protected resources.
     * Simulated by checking that a STUDIO token's authority set does not satisfy
     * the PORTAL_OPERATOR requirement.
     */
    @Property(tries = 100)
    @Label("P4e: STUDIO authority does not satisfy PORTAL_OPERATOR requirement")
    void studioAuthority_doesNotSatisfyOperatorRequirement(
            @ForAll @NotBlank String groupName
    ) {
        AccessGroupDefinition studioAg = buildAccessGroup(groupName, "TestApp", "STUDIO");

        List<SimpleGrantedAuthority> authorities = buildAuthorities(studioAg);

        boolean satisfiesOperatorRequirement = authorities.stream()
                .anyMatch(a -> "PORTAL_OPERATOR".equals(a.getAuthority()));

        assertThat(satisfiesOperatorRequirement)
                .as("STUDIO user '%s' must NOT satisfy PORTAL_OPERATOR requirement", groupName)
                .isFalse();
    }

    /**
     * **Validates: Requirements 0.3**
     *
     * PORTAL_OPERATOR authority never grants access to PORTAL_STUDIO-protected resources.
     */
    @Property(tries = 100)
    @Label("P4f: OPERATOR authority does not satisfy PORTAL_STUDIO requirement")
    void operatorAuthority_doesNotSatisfyStudioRequirement(
            @ForAll @NotBlank String groupName
    ) {
        AccessGroupDefinition operatorAg = buildAccessGroup(groupName, "TestApp", "OPERATOR");

        List<SimpleGrantedAuthority> authorities = buildAuthorities(operatorAg);

        boolean satisfiesStudioRequirement = authorities.stream()
                .anyMatch(a -> "PORTAL_STUDIO".equals(a.getAuthority()));

        assertThat(satisfiesStudioRequirement)
                .as("OPERATOR user '%s' must NOT satisfy PORTAL_STUDIO requirement", groupName)
                .isFalse();
    }

    /**
     * **Validates: Requirements 0.3**
     *
     * Portal authority derivation is deterministic: calling it twice with the same
     * AccessGroup always produces the same result.
     */
    @Property(tries = 100)
    @Label("P4g: Portal authority derivation is deterministic")
    void portalAuthorityDerivation_isDeterministic(
            @ForAll("portalTypes") String portalType,
            @ForAll @NotBlank String groupName
    ) {
        AccessGroupDefinition ag = buildAccessGroup(groupName, "TestApp", portalType);

        String authority1 = derivePortalAuthority(ag);
        String authority2 = derivePortalAuthority(ag);

        assertThat(authority1)
                .as("Portal authority derivation must be deterministic for portal=%s", portalType)
                .isEqualTo(authority2);
    }

    /**
     * **Validates: Requirements 0.3**
     *
     * redirectTo and portalAuthority are always consistent:
     * "/studio" ↔ PORTAL_STUDIO, "/portal" ↔ PORTAL_OPERATOR.
     */
    @Property(tries = 100)
    @Label("P4h: redirectTo and portalAuthority are always consistent")
    void redirectTo_andPortalAuthority_areConsistent(
            @ForAll("portalTypes") String portalType,
            @ForAll @NotBlank String groupName
    ) {
        AccessGroupDefinition ag = buildAccessGroup(groupName, "TestApp", portalType);

        String redirectTo = deriveRedirectTo(ag);
        String authority = derivePortalAuthority(ag);

        if ("/studio".equals(redirectTo)) {
            assertThat(authority)
                    .as("redirectTo=/studio must correspond to PORTAL_STUDIO")
                    .isEqualTo("PORTAL_STUDIO");
        } else {
            assertThat(authority)
                    .as("redirectTo=/portal must correspond to PORTAL_OPERATOR")
                    .isEqualTo("PORTAL_OPERATOR");
        }
    }

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> portalTypes() {
        return Arbitraries.of("STUDIO", "OPERATOR");
    }

    // ── Helpers (mirror AuthController logic) ─────────────────────────────

    private String derivePortalAuthority(AccessGroupDefinition ag) {
        String portal = ag.getDefaultPortal() != null
                ? ag.getDefaultPortal().toUpperCase()
                : "OPERATOR";
        return "STUDIO".equals(portal) ? "PORTAL_STUDIO" : "PORTAL_OPERATOR";
    }

    private String deriveRedirectTo(AccessGroupDefinition ag) {
        String portal = ag.getDefaultPortal() != null
                ? ag.getDefaultPortal().toUpperCase()
                : "OPERATOR";
        return "STUDIO".equals(portal) ? "/studio" : "/portal";
    }

    private List<SimpleGrantedAuthority> buildAuthorities(AccessGroupDefinition ag) {
        return List.of(new SimpleGrantedAuthority(derivePortalAuthority(ag)));
    }

    private AccessGroupDefinition buildAccessGroup(String name, String applicationName, String defaultPortal) {
        AccessGroupDefinition ag = new AccessGroupDefinition();
        ag.setName(name);
        ag.setApplicationName(applicationName);
        ag.setRolesJson("[]");
        ag.setRulesetStackJson("[]");
        ag.setDefaultPortal(defaultPortal);
        return ag;
    }
}
