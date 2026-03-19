package com.antigravity.pega.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.List;
import java.util.Map;

/**
 * JWT Token Provider — tạo và xác thực access token (15 phút) và refresh token (8 giờ).
 * Dùng HMAC-SHA256 với secret key từ application.yml.
 */
@Component
public class JwtTokenProvider {

    private static final Logger log = LoggerFactory.getLogger(JwtTokenProvider.class);

    private static final long ACCESS_TOKEN_VALIDITY_MS  = 15L * 60 * 1000;       // 15 phút
    private static final long REFRESH_TOKEN_VALIDITY_MS = 8L * 60 * 60 * 1000;   // 8 giờ

    private final SecretKey secretKey;

    public JwtTokenProvider(@Value("${app.jwt.secret:antigravity-bpm-platform-secret-key-must-be-at-least-256-bits}") String secret) {
        this.secretKey = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    /**
     * Tạo access token với thông tin operator.
     *
     * @param operatorId  ID của operator
     * @param roles       danh sách roles
     * @param tenantId    tenant ID
     * @return JWT access token string
     */
    public String generateAccessToken(String operatorId, List<String> roles, String tenantId) {
        Date now = new Date();
        Date expiry = new Date(now.getTime() + ACCESS_TOKEN_VALIDITY_MS);

        return Jwts.builder()
                .subject(operatorId)
                .issuedAt(now)
                .expiration(expiry)
                .claims(Map.of(
                        "roles", roles,
                        "tenantId", tenantId != null ? tenantId : "default",
                        "tokenType", "access"
                ))
                .signWith(secretKey)
                .compact();
    }

    /**
     * Tạo refresh token — chỉ chứa operatorId và tenantId.
     *
     * @param operatorId ID của operator
     * @param tenantId   tenant ID
     * @return JWT refresh token string
     */
    public String generateRefreshToken(String operatorId, String tenantId) {
        Date now = new Date();
        Date expiry = new Date(now.getTime() + REFRESH_TOKEN_VALIDITY_MS);

        return Jwts.builder()
                .subject(operatorId)
                .issuedAt(now)
                .expiration(expiry)
                .claims(Map.of(
                        "tenantId", tenantId != null ? tenantId : "default",
                        "tokenType", "refresh"
                ))
                .signWith(secretKey)
                .compact();
    }

    /**
     * Xác thực token và trả về Claims nếu hợp lệ.
     *
     * @param token JWT token string
     * @return Claims nếu hợp lệ
     * @throws JwtException nếu token không hợp lệ hoặc hết hạn
     */
    public Claims validateToken(String token) {
        return Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    /**
     * Lấy operatorId từ token mà không cần validate (dùng khi đã validate rồi).
     */
    public String getOperatorId(String token) {
        return validateToken(token).getSubject();
    }

    /**
     * Lấy tenantId từ token.
     */
    public String getTenantId(String token) {
        return (String) validateToken(token).get("tenantId");
    }

    /**
     * Kiểm tra token có phải access token không.
     */
    public boolean isAccessToken(String token) {
        return "access".equals(validateToken(token).get("tokenType"));
    }

    /**
     * Kiểm tra token có hết hạn chưa.
     */
    public boolean isTokenExpired(String token) {
        try {
            validateToken(token);
            return false;
        } catch (ExpiredJwtException e) {
            return true;
        }
    }

    @SuppressWarnings("unchecked")
    public List<String> getRoles(String token) {
        Object roles = validateToken(token).get("roles");
        if (roles instanceof List<?> list) {
            return (List<String>) list;
        }
        return List.of();
    }
}
