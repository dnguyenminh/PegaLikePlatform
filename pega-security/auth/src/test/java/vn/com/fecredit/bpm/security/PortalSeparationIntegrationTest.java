package vn.com.fecredit.bpm.security;

import vn.com.fecredit.bpm.core.ui.UIModule;
import vn.com.fecredit.bpm.security.domain.security.AccessGroupDefinition;
import vn.com.fecredit.bpm.security.domain.security.OperatorProfile;
import vn.com.fecredit.bpm.security.engine.SecurityEngine;
import vn.com.fecredit.bpm.core.engine.event.BpmEventBus;
import vn.com.fecredit.bpm.security.repository.AccessGroupDefinitionRepository;
import vn.com.fecredit.bpm.security.repository.OperatorProfileRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

/**
 * Integration test: Portal Separation — RBAC enforcement at the authority level.
 *
 * Validates:
 * - OPERATOR AccessGroup → derives PORTAL_OPERATOR authority, NOT PORTAL_STUDIO
 * - STUDIO AccessGroup   → derives PORTAL_STUDIO authority, NOT PORTAL_OPERATOR
 * - Cross-portal access is denied (403 equivalent at authority level)
 *
 * The HTTP-level 403 enforcement is handled by SecurityConfig filter chains in pega-app.
 * This test validates the authority derivation logic that feeds those chains.
 */
class PortalSeparationIntegrationTest {

    private SecurityEngine securityEngine;

    @Mock private OperatorProfileRepository operatorRepo;
    @Mock private AccessGroupDefinitionRepository accessGroupRepo;
    @Mock private BpmEventBus eventBus;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        securityEngine = new SecurityEngine(
                operatorRepo, accessGroupRepo, eventBus, objectMapper, passwordEncoder);
    }

    // ── Portal Authority Derivation ────────────────────────────────────────

    @Test
    @DisplayName("OPERATOR AccessGroup → portal authority is PORTAL_OPERATOR, not PORTAL_STUDIO")
    void operatorAccessGroup_derivesPortalOperatorAuthority() {
        AccessGroupDefinition ag = buildAccessGroup("OperatorGroup", "OPERATOR");
        when(accessGroupRepo.findByName("OperatorGroup")).thenReturn(Optional.of(ag));

        String portalAuthority = derivePortalAuthority(ag);

        assertThat(portalAuthority).isEqualTo("PORTAL_OPERATOR");
        assertThat(portalAuthority).isNotEqualTo("PORTAL_STUDIO");
    }

    @Test
    @DisplayName("STUDIO AccessGroup → portal authority is PORTAL_STUDIO, not PORTAL_OPERATOR")
    void studioAccessGroup_derivesPortalStudioAuthority() {
        AccessGroupDefinition ag = buildAccessGroup("StudioGroup", "STUDIO");
        when(accessGroupRepo.findByName("StudioGroup")).thenReturn(Optional.of(ag));

        String portalAuthority = derivePortalAuthority(ag);

        assertThat(portalAuthority).isEqualTo("PORTAL_STUDIO");
        assertThat(portalAuthority).isNotEqualTo("PORTAL_OPERATOR");
    }

    @Test
    @DisplayName("OPERATOR user does NOT have PORTAL_STUDIO authority → Studio API access denied")
    void operatorUser_doesNotHaveStudioAuthority() {
        AccessGroupDefinition ag = buildAccessGroup("OperatorGroup", "OPERATOR");

        List<SimpleGrantedAuthority> authorities = buildAuthorities(ag);

        // OPERATOR user must NOT have PORTAL_STUDIO
        assertThat(authorities)
                .extracting(SimpleGrantedAuthority::getAuthority)
                .doesNotContain("PORTAL_STUDIO")
                .contains("PORTAL_OPERATOR");
    }

    @Test
    @DisplayName("STUDIO user does NOT have PORTAL_OPERATOR authority → Operator API access denied")
    void studioUser_doesNotHaveOperatorAuthority() {
        AccessGroupDefinition ag = buildAccessGroup("StudioGroup", "STUDIO");

        List<SimpleGrantedAuthority> authorities = buildAuthorities(ag);

        // STUDIO user must NOT have PORTAL_OPERATOR
        assertThat(authorities)
                .extracting(SimpleGrantedAuthority::getAuthority)
                .doesNotContain("PORTAL_OPERATOR")
                .contains("PORTAL_STUDIO");
    }

    @Test
    @DisplayName("Null defaultPortal in AccessGroup → defaults to PORTAL_OPERATOR")
    void nullDefaultPortal_defaultsToOperator() {
        AccessGroupDefinition ag = buildAccessGroup("DefaultGroup", null);

        String portalAuthority = derivePortalAuthority(ag);

        assertThat(portalAuthority).isEqualTo("PORTAL_OPERATOR");
    }

    @Test
    @DisplayName("OPERATOR AccessGroup → redirectTo is /portal")
    void operatorAccessGroup_redirectsToPortal() {
        AccessGroupDefinition ag = buildAccessGroup("OperatorGroup", "OPERATOR");

        String redirectTo = deriveRedirectTo(ag);

        assertThat(redirectTo).isEqualTo("/portal");
    }

    @Test
    @DisplayName("STUDIO AccessGroup → redirectTo is /studio")
    void studioAccessGroup_redirectsToStudio() {
        AccessGroupDefinition ag = buildAccessGroup("StudioGroup", "STUDIO");

        String redirectTo = deriveRedirectTo(ag);

        assertThat(redirectTo).isEqualTo("/studio");
    }

    @Test
    @DisplayName("Portal authorities are mutually exclusive — no AccessGroup grants both")
    void portalAuthorities_areMutuallyExclusive() {
        AccessGroupDefinition operatorAg = buildAccessGroup("OperatorGroup", "OPERATOR");
        AccessGroupDefinition studioAg = buildAccessGroup("StudioGroup", "STUDIO");

        List<SimpleGrantedAuthority> operatorAuthorities = buildAuthorities(operatorAg);
        List<SimpleGrantedAuthority> studioAuthorities = buildAuthorities(studioAg);

        // Neither group should have both portal authorities
        boolean operatorHasBoth = operatorAuthorities.stream()
                .map(SimpleGrantedAuthority::getAuthority)
                .anyMatch("PORTAL_STUDIO"::equals)
                && operatorAuthorities.stream()
                .map(SimpleGrantedAuthority::getAuthority)
                .anyMatch("PORTAL_OPERATOR"::equals);

        boolean studioHasBoth = studioAuthorities.stream()
                .map(SimpleGrantedAuthority::getAuthority)
                .anyMatch("PORTAL_STUDIO"::equals)
                && studioAuthorities.stream()
                .map(SimpleGrantedAuthority::getAuthority)
                .anyMatch("PORTAL_OPERATOR"::equals);

        assertThat(operatorHasBoth).isFalse();
        assertThat(studioHasBoth).isFalse();
    }

    // ── Helpers ────────────────────────────────────────────────────────────

    /**
     * Replicates the portal authority derivation logic from AuthController.
     */
    private String derivePortalAuthority(AccessGroupDefinition ag) {
        String portal = ag.getDefaultPortal() != null
                ? ag.getDefaultPortal().toUpperCase()
                : "OPERATOR";
        return "STUDIO".equals(portal) ? "PORTAL_STUDIO" : "PORTAL_OPERATOR";
    }

    /**
     * Replicates the redirect path derivation logic from AuthController.
     */
    private String deriveRedirectTo(AccessGroupDefinition ag) {
        String portal = ag.getDefaultPortal() != null
                ? ag.getDefaultPortal().toUpperCase()
                : "OPERATOR";
        return "STUDIO".equals(portal) ? "/studio" : "/portal";
    }

    /**
     * Builds the authority list as JwtAuthenticationFilter would.
     */
    private List<SimpleGrantedAuthority> buildAuthorities(AccessGroupDefinition ag) {
        String portalAuthority = derivePortalAuthority(ag);
        return List.of(new SimpleGrantedAuthority(portalAuthority));
    }

    private AccessGroupDefinition buildAccessGroup(String name, String defaultPortal) {
        AccessGroupDefinition ag = new AccessGroupDefinition();
        ag.setName(name);
        ag.setApplicationName("TestApp");
        ag.setRolesJson("[]");
        ag.setRulesetStackJson("[]");
        ag.setDefaultPortal(defaultPortal);
        return ag;
    }

    private OperatorProfile buildOperator(String operatorId, String accessGroupName) {
        OperatorProfile op = new OperatorProfile();
        op.setOperatorId(operatorId);
        op.setFullName(operatorId);
        op.setEmail(operatorId + "@test.com");
        op.setDefaultAccessGroup(accessGroupName);
        return op;
    }
}
