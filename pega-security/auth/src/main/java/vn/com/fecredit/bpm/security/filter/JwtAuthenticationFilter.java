package vn.com.fecredit.bpm.security.filter;

import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.web.filter.OncePerRequestFilter;
import vn.com.fecredit.bpm.security.service.JwtService;

import java.io.IOException;
import java.util.List;

/**
 * JWT Authentication Filter — Step [1] of the Security Pipeline.
 *
 * <p>Extracts Bearer token from Authorization header, validates JWT signature
 * (RS256) and expiry, then sets Spring Security authentication context with
 * operatorId, tenantId, roles, defaultPortal claims.
 */
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(JwtAuthenticationFilter.class);
    private static final String BEARER_PREFIX = "Bearer ";

    private final JwtService jwtService;

    public JwtAuthenticationFilter(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                     HttpServletResponse response,
                                     FilterChain filterChain) throws ServletException, IOException {
        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith(BEARER_PREFIX)) {
            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.substring(BEARER_PREFIX.length());

        try {
            Claims claims = jwtService.validateAndParse(token);

            // Skip refresh tokens — they should not be used for API access
            if ("refresh".equals(claims.get("type", String.class))) {
                filterChain.doFilter(request, response);
                return;
            }

            String operatorId = claims.getSubject();
            @SuppressWarnings("unchecked")
            List<String> roles = claims.get("roles", List.class);
            String defaultPortal = claims.get("defaultPortal", String.class);

            List<SimpleGrantedAuthority> authorities = roles != null
                    ? roles.stream().map(r -> new SimpleGrantedAuthority("ROLE_" + r)).toList()
                    : List.of();

            // Add portal as authority for URL enforcement
            if (defaultPortal != null) {
                authorities = new java.util.ArrayList<>(authorities);
                authorities.add(new SimpleGrantedAuthority("PORTAL_" + defaultPortal));
            }

            var authentication = new UsernamePasswordAuthenticationToken(
                    operatorId, null, authorities);
            authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

            // Store claims as request attributes for downstream use
            request.setAttribute("jwt.tenantId", claims.get("tenantId", String.class));
            request.setAttribute("jwt.defaultPortal", defaultPortal);
            request.setAttribute("jwt.accessGroup", claims.get("accessGroup", String.class));
            request.setAttribute("jwt.roles", roles);

            SecurityContextHolder.getContext().setAuthentication(authentication);

        } catch (Exception e) {
            log.debug("JWT validation failed: {}", e.getMessage());
            // Don't set authentication — let Spring Security handle 401
        }

        filterChain.doFilter(request, response);
    }
}
