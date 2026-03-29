package vn.com.fecredit.bpm.security.api.dto;

/**
 * Request payload for token refresh.
 *
 * @param refreshToken the refresh token to exchange for a new token pair
 */
public record RefreshRequest(String refreshToken) {}
