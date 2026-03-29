package vn.com.fecredit.bpm.security.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.security.config.JwtProperties;

import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.security.NoSuchAlgorithmException;
import java.security.interfaces.RSAPrivateKey;
import java.security.interfaces.RSAPublicKey;
import java.time.Instant;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * JWT token service using RS256 (RSA) algorithm.
 * Generates and validates access tokens and refresh tokens.
 *
 * <p>JWT claims include: sub (operatorId), tenantId, roles, defaultPortal,
 * accessGroup, rulesets, exp.
 */
@Service
public class JwtService {

    private static final Logger log = LoggerFactory.getLogger(JwtService.class);

    private final JwtProperties properties;
    private RSAPublicKey publicKey;
    private RSAPrivateKey privateKey;

    public JwtService(JwtProperties properties) {
        this.properties = properties;
    }

    @PostConstruct
    public void init() {
        try {
            KeyPairGenerator generator = KeyPairGenerator.getInstance("RSA");
            generator.initialize(2048);
            KeyPair keyPair = generator.generateKeyPair();
            this.publicKey = (RSAPublicKey) keyPair.getPublic();
            this.privateKey = (RSAPrivateKey) keyPair.getPrivate();
            log.info("RSA key pair generated for JWT signing");
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("RSA algorithm not available", e);
        }
    }

    /**
     * Generate an access token with full claims.
     */
    public String generateAccessToken(String operatorId, String tenantId,
                                       List<String> roles, String defaultPortal,
                                       String accessGroup, List<String> rulesets) {
        Instant now = Instant.now();
        Instant expiry = now.plusSeconds(properties.accessTokenExpirationMinutes() * 60L);

        return Jwts.builder()
                .subject(operatorId)
                .claim("tenantId", tenantId)
                .claim("roles", roles)
                .claim("defaultPortal", defaultPortal)
                .claim("accessGroup", accessGroup)
                .claim("rulesets", rulesets)
                .issuedAt(Date.from(now))
                .expiration(Date.from(expiry))
                .id(UUID.randomUUID().toString())
                .signWith(privateKey, Jwts.SIG.RS256)
                .compact();
    }

    /**
     * Generate a refresh token (minimal claims).
     */
    public String generateRefreshToken(String operatorId) {
        Instant now = Instant.now();
        Instant expiry = now.plusSeconds(properties.refreshTokenExpirationHours() * 3600L);

        return Jwts.builder()
                .subject(operatorId)
                .claim("type", "refresh")
                .issuedAt(Date.from(now))
                .expiration(Date.from(expiry))
                .id(UUID.randomUUID().toString())
                .signWith(privateKey, Jwts.SIG.RS256)
                .compact();
    }

    /**
     * Validate token and extract all claims.
     *
     * @throws io.jsonwebtoken.JwtException if token is invalid or expired
     */
    public Claims validateAndParse(String token) {
        return Jwts.parser()
                .verifyWith(publicKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    /**
     * Extract the subject (operatorId) from a token.
     */
    public String extractSubject(String token) {
        return validateAndParse(token).getSubject();
    }

    /**
     * Check if a token is a refresh token.
     */
    public boolean isRefreshToken(String token) {
        Claims claims = validateAndParse(token);
        return "refresh".equals(claims.get("type", String.class));
    }

    /**
     * Get access token expiration in seconds.
     */
    public long getAccessTokenExpirationSeconds() {
        return properties.accessTokenExpirationMinutes() * 60L;
    }

    /** Expose public key for testing or external verification. */
    public RSAPublicKey getPublicKey() {
        return publicKey;
    }
}
