package vn.com.fecredit.bpm.app.config;

import vn.com.fecredit.bpm.app.security.JwtAuthenticationFilter;
import vn.com.fecredit.bpm.app.security.JwtTokenProvider;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.core.annotation.Order;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

/**
 * Spring Security — 3 ordered filter chains for Dual Portal Architecture.
 *
 * Chain 1 (@Order 1): Studio portal + Studio APIs → requires PORTAL_STUDIO authority
 * Chain 2 (@Order 2): Operator portal + Operator APIs → requires PORTAL_OPERATOR authority
 * Chain 3 (@Order 3): Public endpoints + shared authenticated endpoints
 */
@Configuration
@Profile("!test")
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtTokenProvider jwtTokenProvider;

    public SecurityConfig(JwtTokenProvider jwtTokenProvider) {
        this.jwtTokenProvider = jwtTokenProvider;
    }

    // ── Chain 1: Studio Portal ─────────────────────────────────────────────

    /**
     * Secures Dev Studio portal and all Studio-specific APIs.
     * Requires PORTAL_STUDIO authority — OPERATOR users get 403.
     */
    @Bean
    @Order(1)
    public SecurityFilterChain studioFilterChain(HttpSecurity http) throws Exception {
        http
            .securityMatcher(
                "/studio/**",
                "/api/rules/**",
                "/api/flows/**",
                "/api/data/classes/**",
                "/api/connectors/**"
            )
            .csrf(AbstractHttpConfigurer::disable)
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .anyRequest().hasAuthority("PORTAL_STUDIO")
            )
            .addFilterBefore(
                new JwtAuthenticationFilter(jwtTokenProvider),
                UsernamePasswordAuthenticationFilter.class
            );
        return http.build();
    }

    // ── Chain 2: Operator Portal ───────────────────────────────────────────

    /**
     * Secures Operator portal and all Operator-specific APIs.
     * Requires PORTAL_OPERATOR authority — STUDIO users get 403.
     */
    @Bean
    @Order(2)
    public SecurityFilterChain operatorFilterChain(HttpSecurity http) throws Exception {
        http
            .securityMatcher(
                "/portal/**",
                "/api/cases/**",
                "/api/worklist/**",
                "/api/assignments/**"
            )
            .csrf(AbstractHttpConfigurer::disable)
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .anyRequest().hasAuthority("PORTAL_OPERATOR")
            )
            .addFilterBefore(
                new JwtAuthenticationFilter(jwtTokenProvider),
                UsernamePasswordAuthenticationFilter.class
            );
        return http.build();
    }

    // ── Chain 3: Public + Shared Endpoints ────────────────────────────────

    /**
     * Handles public endpoints (auth, static assets) and shared authenticated endpoints.
     * Catch-all for anything not matched by chains 1 or 2.
     */
    @Bean
    @Order(3)
    public SecurityFilterChain defaultFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // Auth endpoints — public
                .requestMatchers("/api/auth/**", "/api/v1/auth/**").permitAll()
                // Swagger/OpenAPI
                .requestMatchers("/swagger-ui/**", "/v3/api-docs/**", "/swagger-ui.html").permitAll()
                // Actuator health
                .requestMatchers("/actuator/health", "/actuator/info").permitAll()
                // Shell SPA static assets
                .requestMatchers("/ui/**", "/", "/login", "/favicon.ico", "/assets/**", "/shims/**").permitAll()
                // Module JS chunks
                .requestMatchers("/ui/modules/**").permitAll()
                // UI manifest — public (contains only routing metadata, no sensitive data)
                .requestMatchers("/api/ui/manifest").permitAll()
                // All other API endpoints require authentication
                .anyRequest().authenticated()
            )
            .addFilterBefore(
                new JwtAuthenticationFilter(jwtTokenProvider),
                UsernamePasswordAuthenticationFilter.class
            );
        return http.build();
    }

    // ── Shared Beans ───────────────────────────────────────────────────────

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOriginPatterns(List.of(
            "http://localhost:5173",
            "http://localhost:3000",
            "https://*.fecredit.com.vn"
        ));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setExposedHeaders(List.of("Authorization", "X-Refresh-Token"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }
}
