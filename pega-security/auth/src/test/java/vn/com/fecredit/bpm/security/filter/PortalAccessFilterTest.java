package vn.com.fecredit.bpm.security.filter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;

import java.io.IOException;
import java.util.List;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for {@link PortalAccessFilter}.
 * Validates portal URL namespace enforcement.
 */
class PortalAccessFilterTest {

    private PortalAccessFilter filter;
    private FilterChain filterChain;

    @BeforeEach
    void setUp() {
        filter = new PortalAccessFilter();
        filterChain = mock(FilterChain.class);
        SecurityContextHolder.clearContext();
    }

    @Test
    void studioUser_accessStudio_allowed() throws ServletException, IOException {
        setAuthentication("dev1", "PORTAL_STUDIO");

        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/studio/cases");
        request.setRequestURI("/studio/cases");
        MockHttpServletResponse response = new MockHttpServletResponse();

        filter.doFilterInternal(request, response, filterChain);

        verify(filterChain).doFilter(request, response);
        assertThat(response.getStatus()).isEqualTo(200);
    }

    @Test
    void operatorUser_accessPortal_allowed() throws ServletException, IOException {
        setAuthentication("worker1", "PORTAL_OPERATOR");

        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/portal/worklist");
        request.setRequestURI("/portal/worklist");
        MockHttpServletResponse response = new MockHttpServletResponse();

        filter.doFilterInternal(request, response, filterChain);

        verify(filterChain).doFilter(request, response);
        assertThat(response.getStatus()).isEqualTo(200);
    }

    @Test
    void operatorUser_accessStudio_forbidden() throws ServletException, IOException {
        setAuthentication("worker1", "PORTAL_OPERATOR");

        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/studio/rules");
        request.setRequestURI("/studio/rules");
        MockHttpServletResponse response = new MockHttpServletResponse();

        filter.doFilterInternal(request, response, filterChain);

        verify(filterChain, never()).doFilter(request, response);
        assertThat(response.getStatus()).isEqualTo(403);
        assertThat(response.getContentAsString()).contains("PORTAL_MISMATCH");
        assertThat(response.getContentAsString()).contains("/portal");
    }

    @Test
    void studioUser_accessPortal_forbidden() throws ServletException, IOException {
        setAuthentication("dev1", "PORTAL_STUDIO");

        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/portal/worklist");
        request.setRequestURI("/portal/worklist");
        MockHttpServletResponse response = new MockHttpServletResponse();

        filter.doFilterInternal(request, response, filterChain);

        verify(filterChain, never()).doFilter(request, response);
        assertThat(response.getStatus()).isEqualTo(403);
        assertThat(response.getContentAsString()).contains("PORTAL_MISMATCH");
        assertThat(response.getContentAsString()).contains("/studio");
    }

    @Test
    void unauthenticatedUser_accessStudio_passesThrough() throws ServletException, IOException {
        // No authentication set — filter should pass through
        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/studio/rules");
        request.setRequestURI("/studio/rules");
        MockHttpServletResponse response = new MockHttpServletResponse();

        filter.doFilterInternal(request, response, filterChain);

        verify(filterChain).doFilter(request, response);
    }

    @Test
    void authenticatedUser_accessApiEndpoint_passesThrough() throws ServletException, IOException {
        setAuthentication("op1", "PORTAL_OPERATOR");

        MockHttpServletRequest request = new MockHttpServletRequest("GET", "/api/v1/cases");
        request.setRequestURI("/api/v1/cases");
        MockHttpServletResponse response = new MockHttpServletResponse();

        filter.doFilterInternal(request, response, filterChain);

        verify(filterChain).doFilter(request, response);
    }

    private void setAuthentication(String principal, String portalAuthority) {
        var auth = new UsernamePasswordAuthenticationToken(
                principal, null,
                List.of(new SimpleGrantedAuthority(portalAuthority)));
        SecurityContextHolder.getContext().setAuthentication(auth);
    }
}
