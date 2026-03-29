package vn.com.fecredit.bpm.security.filter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

/**
 * Portal URL Namespace Enforcement Filter.
 *
 * <p>Enforces that:
 * <ul>
 *   <li>{@code /studio/**} requires {@code defaultPortal=STUDIO} in JWT</li>
 *   <li>{@code /portal/**} requires {@code defaultPortal=OPERATOR} in JWT</li>
 * </ul>
 *
 * <p>Returns 403 Forbidden with redirect hint if portal mismatch detected.
 */
public class PortalAccessFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(PortalAccessFilter.class);

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                     HttpServletResponse response,
                                     FilterChain filterChain) throws ServletException, IOException {
        String path = request.getRequestURI();
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        if (auth != null && auth.isAuthenticated()) {
            if (path.startsWith("/studio/") || path.equals("/studio")) {
                if (!hasPortalAuthority(auth, "PORTAL_STUDIO")) {
                    log.debug("OPERATOR user attempted to access /studio/** — denied");
                    response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                    response.setContentType("application/json");
                    response.getWriter().write(
                            "{\"error\":\"PORTAL_MISMATCH\",\"message\":\"STUDIO portal required\",\"redirectTo\":\"/portal\"}");
                    return;
                }
            } else if (path.startsWith("/portal/") || path.equals("/portal")) {
                if (!hasPortalAuthority(auth, "PORTAL_OPERATOR")) {
                    log.debug("STUDIO user attempted to access /portal/** — denied");
                    response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                    response.setContentType("application/json");
                    response.getWriter().write(
                            "{\"error\":\"PORTAL_MISMATCH\",\"message\":\"OPERATOR portal required\",\"redirectTo\":\"/studio\"}");
                    return;
                }
            }
        }

        filterChain.doFilter(request, response);
    }

    private boolean hasPortalAuthority(Authentication auth, String authority) {
        return auth.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .anyMatch(a -> a.equals(authority));
    }
}
