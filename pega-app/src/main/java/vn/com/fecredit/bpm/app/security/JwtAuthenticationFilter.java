package vn.com.fecredit.bpm.app.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

/**
 * JWT Authentication Filter — extract and validate Bearer token from Authorization header.
 */
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(JwtAuthenticationFilter.class);
    private static final String BEARER_PREFIX = "Bearer ";

    private final JwtTokenProvider jwtTokenProvider;

    public JwtAuthenticationFilter(JwtTokenProvider jwtTokenProvider) {
        this.jwtTokenProvider = jwtTokenProvider;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        String token = extractToken(request);

        if (token != null) {
            try {
                Claims claims = jwtTokenProvider.validateToken(token);

                // Reject refresh tokens used as access tokens
                if ("refresh".equals(claims.get("type"))) {
                    log.warn("Refresh token used as access token rejected: {}", request.getRequestURI());
                    filterChain.doFilter(request, response);
                    return;
                }

                String operatorId = claims.getSubject();
                @SuppressWarnings("unchecked")
                List<String> roles = claims.get("roles") instanceof List<?> r ? (List<String>) r : List.of();
                String tenantId = (String) claims.getOrDefault("tenantId", "default");

                // Derive portal authority from defaultPortal claim (set by JwtService)
                String defaultPortal = (String) claims.getOrDefault("defaultPortal", "OPERATOR");
                String portalAuthority = "STUDIO".equalsIgnoreCase(defaultPortal)
                        ? "PORTAL_STUDIO" : "PORTAL_OPERATOR";

                List<SimpleGrantedAuthority> authorities = new ArrayList<>();
                roles.stream()
                        .map(role -> new SimpleGrantedAuthority("ROLE_" + role))
                        .forEach(authorities::add);
                authorities.add(new SimpleGrantedAuthority(portalAuthority));

                var authentication = new UsernamePasswordAuthenticationToken(
                        operatorId, null, authorities);
                authentication.setDetails(tenantId);

                SecurityContextHolder.getContext().setAuthentication(authentication);
                log.debug("JWT authenticated: operator={}, tenant={}, portal={}", operatorId, tenantId, portalAuthority);

            } catch (JwtException e) {
                log.warn("JWT validation failed for {}: {}", request.getRequestURI(), e.getMessage());
                SecurityContextHolder.clearContext();
            }
        }

        filterChain.doFilter(request, response);
    }

    private String extractToken(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (StringUtils.hasText(header) && header.startsWith(BEARER_PREFIX)) {
            return header.substring(BEARER_PREFIX.length());
        }
        return null;
    }
}
