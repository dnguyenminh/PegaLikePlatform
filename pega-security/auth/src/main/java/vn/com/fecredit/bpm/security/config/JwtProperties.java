package vn.com.fecredit.bpm.security.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

/**
 * JWT configuration properties.
 *
 * @param accessTokenExpirationMinutes  access token validity in minutes (default 15)
 * @param refreshTokenExpirationHours   refresh token validity in hours (default 8)
 */
@ConfigurationProperties(prefix = "bpm.security.jwt")
public record JwtProperties(
        int accessTokenExpirationMinutes,
        int refreshTokenExpirationHours
) {
    public JwtProperties {
        if (accessTokenExpirationMinutes <= 0) accessTokenExpirationMinutes = 15;
        if (refreshTokenExpirationHours <= 0) refreshTokenExpirationHours = 8;
    }

    public JwtProperties() {
        this(15, 8);
    }
}
