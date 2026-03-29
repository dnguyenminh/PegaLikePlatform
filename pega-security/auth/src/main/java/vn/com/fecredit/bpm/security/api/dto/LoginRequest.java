package vn.com.fecredit.bpm.security.api.dto;

/**
 * Login request payload from the frontend.
 *
 * @param username  operator ID (maps to operatorId in the system)
 * @param password  plain-text password (will be verified against BCrypt hash)
 */
public record LoginRequest(String username, String password) {}
