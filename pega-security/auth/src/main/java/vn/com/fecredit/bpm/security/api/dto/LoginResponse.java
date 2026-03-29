package vn.com.fecredit.bpm.security.api.dto;

/**
 * Response returned after successful authentication.
 *
 * @param token         JWT access token
 * @param refreshToken  JWT refresh token
 * @param expiresIn     access token validity in seconds
 * @param operatorId    authenticated operator's ID
 * @param defaultPortal "STUDIO" or "OPERATOR" — the portal this user belongs to
 * @param redirectTo    "/studio" or "/portal" — where the shell SPA should navigate
 */
public record LoginResponse(
        String token,
        String refreshToken,
        long expiresIn,
        String operatorId,
        String defaultPortal,
        String redirectTo
) {}
