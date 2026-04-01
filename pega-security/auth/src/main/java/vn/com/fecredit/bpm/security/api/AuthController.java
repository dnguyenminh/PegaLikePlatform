package vn.com.fecredit.bpm.security.api;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import vn.com.fecredit.bpm.security.api.dto.LoginRequest;
import vn.com.fecredit.bpm.security.api.dto.LoginResponse;
import vn.com.fecredit.bpm.security.api.dto.RefreshRequest;
import vn.com.fecredit.bpm.security.api.dto.RefreshResponse;
import vn.com.fecredit.bpm.security.service.AuthenticationService;

import org.springframework.web.bind.annotation.RequestParam;

/**
 * Authentication REST controller.
 *
 * <p>Endpoints:
 * <ul>
 *   <li>POST /api/v1/auth/login — authenticate and get JWT + refreshToken</li>
 *   <li>POST /api/v1/auth/refresh — exchange refreshToken for new token pair</li>
 *   <li>POST /api/v1/auth/switch-access-group — switch active access group</li>
 * </ul>
 */
@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationService authenticationService;

    /**
     * Login with operatorId and password.
     *
     * @param request login credentials
     * @return JWT token, refresh token, defaultPortal, and redirectTo
     */
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        LoginResponse loginResponse = authenticationService.login(request);
        return ResponseEntity.ok(loginResponse);
    }

    /**
     * Refresh tokens using a valid refresh token.
     *
     * @param request containing the refresh token
     * @return new token pair with expiresIn
     */
    @PostMapping("/refresh")
    public ResponseEntity<RefreshResponse> refresh(@RequestBody RefreshRequest request) {
        RefreshResponse refreshResponse = authenticationService.refresh(request);
        return ResponseEntity.ok(refreshResponse);
    }

    /**
     * Switch the active access group for the current session.
     */
    @PostMapping("/switch-access-group")
    public ResponseEntity<java.util.Map<String, Object>> switchAccessGroup(@RequestParam String group) {
        return ResponseEntity.ok(java.util.Map.of(
                "accessGroup", group,
                "message", "Access group switched to " + group));
    }
}
