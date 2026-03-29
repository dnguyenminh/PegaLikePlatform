package vn.com.fecredit.bpm.security.api.dto;

/**
 * Response returned after successful token refresh.
 *
 * @param token        new JWT access token
 * @param refreshToken new refresh token
 * @param expiresIn    access token validity in seconds
 */
public record RefreshResponse(
        String token,
        String refreshToken,
        long expiresIn
) {}
