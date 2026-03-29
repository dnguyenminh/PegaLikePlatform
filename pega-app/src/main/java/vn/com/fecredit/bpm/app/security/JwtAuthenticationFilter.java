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
import java.util.List;

/**
 * JWT Authentication Filter — extract và validate Bearer token từ Authorization header.
 * Chạy một lần mỗi request (OncePerRequestFilter).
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

                // Chỉ chấp nhận access token (không phải refresh token)
                if ("refresh".equals(claims.get("type"))) {
                    log.warn("Refresh token dùng như access token bị từ chối: {}", request.getRequestURI());
                    filterChain.doFilter(request, response);
                    return;
                }

                String operatorId = claims.getSubject();
                @SuppressWarnings("unchecked")
                List<String> roles = (List<String>) claims.getOrDefault("roles", List.of());
                String tenantId = (String) claims.getOrDefault("tenantId", "default");
                String portalAuthority = (String) claims.getOrDefault("portalAuthority", "PORTAL_OPERATOR");

                List<SimpleGrantedAuthority> authorities = new java.util.ArrayList<>();
                // Add role-based authorities
                roles.stream()
                        .map(role -> new SimpleGrantedAuthority("ROLE_" + role))
                        .forEach(authorities::add);
                // Add portal authority (PORTAL_STUDIO or PORTAL_OPERATOR)
                authorities.add(new SimpleGrantedAuthority(portalAuthority));

                var authentication = new UsernamePasswordAuthenticationToken(
                        operatorId, null, authorities);

                // Lưu tenantId vào details để TenantContext có thể đọc
                authentication.setDetails(tenantId);

                SecurityContextHolder.getContext().setAuthentication(authentication);
                log.debug("JWT authenticated: operator={}, tenant={}", operatorId, tenantId);

            } catch (JwtException e) {
                log.warn("JWT validation failed for {}: {}", request.getRequestURI(), e.getMessage());
                SecurityContextHolder.clearContext();
            }
        }

        filterChain.doFilter(request, response);
    }

    /**
     * Extract Bearer token từ Authorization header.
     */
    private String extractToken(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (StringUtils.hasText(header) && header.startsWith(BEARER_PREFIX)) {
            return header.substring(BEARER_PREFIX.length());
        }
        return null;
    }
}
