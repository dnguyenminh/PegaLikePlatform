package vn.com.fecredit.bpm.security.filter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import net.jqwik.api.*;
import net.jqwik.api.constraints.AlphaChars;
import net.jqwik.api.constraints.StringLength;
import net.jqwik.api.lifecycle.AfterTry;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;

import java.io.IOException;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

/**
 * Property-Based Tests for Portal URL Namespace Enforcement.
 *
 * <p><b>Property 19: Portal URL Namespace Enforcement</b>
 * <p>For any generated URL path under {@code /studio/**}, an OPERATOR user
 * (with only PORTAL_OPERATOR authority) gets 403.
 * For any generated URL path under {@code /portal/**}, a STUDIO user
 * (with only PORTAL_STUDIO authority) gets 403.
 *
 * <p><b>Validates: Requirements E5.2, E5.3, E5.4</b>
 */
class PortalUrlNamespaceEnforcementPropertyTest {

    private final PortalAccessFilter filter = new PortalAccessFilter();

    @AfterTry
    void clearSecurityContext() {
        SecurityContextHolder.clearContext();
    }

    // ── P19a: OPERATOR user rejected at /studio/** ─────────────────────────

    /**
     * For any path under /studio/**, an authenticated OPERATOR user must receive 403.
     *
     * <p><b>Validates: Requirements E5.2, E5.3</b>
     */
    @Property(tries = 100)
    @Label("P19a: OPERATOR user is rejected (403) at any /studio/** path")
    void operatorUser_rejectedAtStudioPaths(
            @ForAll("studioSubPaths") String subPath
    ) throws ServletException, IOException {
        setAuthentication("operator-user", "PORTAL_OPERATOR");
        String fullPath = "/studio/" + subPath;

        MockHttpServletRequest request = new MockHttpServletRequest("GET", fullPath);
        request.setRequestURI(fullPath);
        MockHttpServletResponse response = new MockHttpServletResponse();
        FilterChain chain = mock(FilterChain.class);

        filter.doFilterInternal(request, response, chain);

        assertThat(response.getStatus())
                .as("OPERATOR accessing %s must get 403", fullPath)
                .isEqualTo(403);
        verify(chain, never()).doFilter(request, response);
        assertThat(response.getContentAsString()).contains("PORTAL_MISMATCH");
    }

    // ── P19b: STUDIO user rejected at /portal/** ───────────────────────────

    /**
     * For any path under /portal/**, an authenticated STUDIO user must receive 403.
     *
     * <p><b>Validates: Requirements E5.2, E5.4</b>
     */
    @Property(tries = 100)
    @Label("P19b: STUDIO user is rejected (403) at any /portal/** path")
    void studioUser_rejectedAtPortalPaths(
            @ForAll("portalSubPaths") String subPath
    ) throws ServletException, IOException {
        setAuthentication("studio-user", "PORTAL_STUDIO");
        String fullPath = "/portal/" + subPath;

        MockHttpServletRequest request = new MockHttpServletRequest("GET", fullPath);
        request.setRequestURI(fullPath);
        MockHttpServletResponse response = new MockHttpServletResponse();
        FilterChain chain = mock(FilterChain.class);

        filter.doFilterInternal(request, response, chain);

        assertThat(response.getStatus())
                .as("STUDIO user accessing %s must get 403", fullPath)
                .isEqualTo(403);
        verify(chain, never()).doFilter(request, response);
        assertThat(response.getContentAsString()).contains("PORTAL_MISMATCH");
    }

    // ── P19c: OPERATOR at /studio root is also rejected ────────────────────

    /**
     * OPERATOR user accessing exactly /studio (no trailing slash) must also be rejected.
     *
     * <p><b>Validates: Requirements E5.2, E5.3</b>
     */
    @Property(tries = 100)
    @Label("P19c: OPERATOR user is rejected (403) at /studio root")
    void operatorUser_rejectedAtStudioRoot(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String username
    ) throws ServletException, IOException {
        setAuthentication(username, "PORTAL_OPERATOR");

        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/studio");
        request.setRequestURI("/studio");
        MockHttpServletResponse response = new MockHttpServletResponse();
        FilterChain chain = mock(FilterChain.class);

        filter.doFilterInternal(request, response, chain);

        assertThat(response.getStatus())
                .as("OPERATOR '%s' accessing /studio must get 403", username)
                .isEqualTo(403);
        verify(chain, never()).doFilter(request, response);
    }

    // ── P19d: STUDIO at /portal root is also rejected ──────────────────────

    /**
     * STUDIO user accessing exactly /portal (no trailing slash) must also be rejected.
     *
     * <p><b>Validates: Requirements E5.2, E5.4</b>
     */
    @Property(tries = 100)
    @Label("P19d: STUDIO user is rejected (403) at /portal root")
    void studioUser_rejectedAtPortalRoot(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String username
    ) throws ServletException, IOException {
        setAuthentication(username, "PORTAL_STUDIO");

        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/portal");
        request.setRequestURI("/portal");
        MockHttpServletResponse response = new MockHttpServletResponse();
        FilterChain chain = mock(FilterChain.class);

        filter.doFilterInternal(request, response, chain);

        assertThat(response.getStatus())
                .as("STUDIO user '%s' accessing /portal must get 403", username)
                .isEqualTo(403);
        verify(chain, never()).doFilter(request, response);
    }

    // ── P19e: Correct user passes through ──────────────────────────────────

    /**
     * STUDIO user accessing /studio/** must pass through (not rejected).
     * OPERATOR user accessing /portal/** must pass through (not rejected).
     *
     * <p><b>Validates: Requirements E5.2, E5.3, E5.4</b>
     */
    @Property(tries = 100)
    @Label("P19e: Correct portal authority passes through the filter")
    void correctAuthority_passesThrough(
            @ForAll("matchingPortalAndPath") Tuple.Tuple2<String, String> authorityAndPath
    ) throws ServletException, IOException {
        String authority = authorityAndPath.get1();
        String path = authorityAndPath.get2();
        setAuthentication("valid-user", authority);

        MockHttpServletRequest request = new MockHttpServletRequest("GET", path);
        request.setRequestURI(path);
        MockHttpServletResponse response = new MockHttpServletResponse();
        FilterChain chain = mock(FilterChain.class);

        filter.doFilterInternal(request, response, chain);

        assertThat(response.getStatus())
                .as("User with %s accessing %s must pass through", authority, path)
                .isNotEqualTo(403);
        verify(chain).doFilter(request, response);
    }

    // ── P19f: Redirect hint in 403 response body ───────────────────────────

    /**
     * When OPERATOR is rejected at /studio/**, the response body must contain
     * redirectTo "/portal". When STUDIO is rejected at /portal/**, the response
     * body must contain redirectTo "/studio".
     *
     * <p><b>Validates: Requirements E5.3, E5.4</b>
     */
    @Property(tries = 100)
    @Label("P19f: 403 response contains correct redirect hint")
    void rejectedResponse_containsCorrectRedirectHint(
            @ForAll("mismatchedPortalAndPath") Tuple.Tuple3<String, String, String> tuple
    ) throws ServletException, IOException {
        String authority = tuple.get1();
        String path = tuple.get2();
        String expectedRedirect = tuple.get3();
        setAuthentication("test-user", authority);

        MockHttpServletRequest request = new MockHttpServletRequest("GET", path);
        request.setRequestURI(path);
        MockHttpServletResponse response = new MockHttpServletResponse();
        FilterChain chain = mock(FilterChain.class);

        filter.doFilterInternal(request, response, chain);

        assertThat(response.getStatus()).isEqualTo(403);
        assertThat(response.getContentAsString())
                .as("Redirect hint must point to %s", expectedRedirect)
                .contains(expectedRedirect);
    }

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> studioSubPaths() {
        return pathSegments().map(seg -> seg.isEmpty() ? "home" : seg);
    }

    @Provide
    Arbitrary<String> portalSubPaths() {
        return pathSegments().map(seg -> seg.isEmpty() ? "worklist" : seg);
    }

    @Provide
    Arbitrary<Tuple.Tuple2<String, String>> matchingPortalAndPath() {
        Arbitrary<Tuple.Tuple2<String, String>> studioMatch = pathSegments()
                .map(seg -> Tuple.of("PORTAL_STUDIO", "/studio/" + (seg.isEmpty() ? "home" : seg)));
        Arbitrary<Tuple.Tuple2<String, String>> operatorMatch = pathSegments()
                .map(seg -> Tuple.of("PORTAL_OPERATOR", "/portal/" + (seg.isEmpty() ? "worklist" : seg)));
        return Arbitraries.oneOf(studioMatch, operatorMatch);
    }

    @Provide
    Arbitrary<Tuple.Tuple3<String, String, String>> mismatchedPortalAndPath() {
        // OPERATOR at /studio/** → redirect to /portal
        Arbitrary<Tuple.Tuple3<String, String, String>> operatorAtStudio = pathSegments()
                .map(seg -> Tuple.of("PORTAL_OPERATOR",
                        "/studio/" + (seg.isEmpty() ? "rules" : seg),
                        "/portal"));
        // STUDIO at /portal/** → redirect to /studio
        Arbitrary<Tuple.Tuple3<String, String, String>> studioAtPortal = pathSegments()
                .map(seg -> Tuple.of("PORTAL_STUDIO",
                        "/portal/" + (seg.isEmpty() ? "worklist" : seg),
                        "/studio"));
        return Arbitraries.oneOf(operatorAtStudio, studioAtPortal);
    }

    /**
     * Generates realistic URL path segments like "cases", "rules/edit", "worklist/123".
     */
    private Arbitrary<String> pathSegments() {
        Arbitrary<String> segment = Arbitraries.of(
                "cases", "rules", "worklist", "home", "dashboard",
                "settings", "flows", "data", "reports", "security",
                "integration", "decisions", "sla", "notifications"
        );
        Arbitrary<String> suffix = Arbitraries.of(
                "", "/list", "/create", "/edit", "/123", "/detail/456",
                "/config/advanced", "/view"
        );
        return Combinators.combine(segment, suffix).as((s, sfx) -> s + sfx);
    }

    // ── Helpers ─────────────────────────────────────────────────────────────

    private void setAuthentication(String principal, String portalAuthority) {
        var auth = new UsernamePasswordAuthenticationToken(
                principal, null,
                List.of(new SimpleGrantedAuthority(portalAuthority)));
        SecurityContextHolder.getContext().setAuthentication(auth);
    }
}
