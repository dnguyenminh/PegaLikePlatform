package vn.com.fecredit.bpm.security.service;

import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.security.api.dto.LoginRequest;
import vn.com.fecredit.bpm.security.api.dto.LoginResponse;
import vn.com.fecredit.bpm.security.api.dto.RefreshRequest;
import vn.com.fecredit.bpm.security.api.dto.RefreshResponse;
import vn.com.fecredit.bpm.security.domain.AccessGroup;
import vn.com.fecredit.bpm.security.domain.AccessRole;
import vn.com.fecredit.bpm.security.domain.Operator;
import vn.com.fecredit.bpm.security.repository.OperatorRepository;

import java.util.List;

/**
 * Authentication service handling login and token refresh flows.
 *
 * <p>Login: validates credentials → generates JWT + refreshToken → returns portal redirect.
 * <p>Refresh: validates refresh token → generates new JWT + refreshToken pair.
 */
@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private static final Logger log = LoggerFactory.getLogger(AuthenticationService.class);

    private final OperatorRepository operatorRepository;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;

    /**
     * Authenticate operator and return JWT tokens.
     *
     * @param request login credentials (operatorId + password)
     * @return LoginResponse with token, refreshToken, defaultPortal, redirectTo
     * @throws BadCredentialsException if credentials are invalid
     */
    public LoginResponse login(LoginRequest request) {
        Operator operator = operatorRepository.findByOperatorId(request.username())
                .orElseThrow(() -> new BadCredentialsException("Invalid credentials"));

        if (!operator.isActive()) {
            throw new BadCredentialsException("Account is disabled");
        }

        if (!passwordEncoder.matches(request.password(), operator.getPassword())) {
            throw new BadCredentialsException("Invalid credentials");
        }

        return buildLoginResponse(operator);
    }

    /**
     * Refresh tokens using a valid refresh token.
     *
     * @param request containing the refresh token
     * @return new token pair
     * @throws BadCredentialsException if refresh token is invalid
     */
    public RefreshResponse refresh(RefreshRequest request) {
        try {
            if (!jwtService.isRefreshToken(request.refreshToken())) {
                throw new BadCredentialsException("Not a refresh token");
            }

            String operatorId = jwtService.extractSubject(request.refreshToken());
            Operator operator = operatorRepository.findByOperatorId(operatorId)
                    .orElseThrow(() -> new BadCredentialsException("Operator not found"));

            if (!operator.isActive()) {
                throw new BadCredentialsException("Account is disabled");
            }

            AccessGroup ag = operator.getAccessGroup();
            String tenantId = ag != null ? ag.getId() : "";
            List<String> roles = extractRoles(operator);
            String defaultPortal = ag != null ? ag.getDefaultPortal().name() : "OPERATOR";
            String accessGroup = ag != null ? ag.getGroupName() : "";
            List<String> rulesets = buildRulesets(operator);

            String newToken = jwtService.generateAccessToken(
                    operatorId, tenantId, roles, defaultPortal, accessGroup, rulesets);
            String newRefreshToken = jwtService.generateRefreshToken(operatorId);

            return new RefreshResponse(
                    newToken,
                    newRefreshToken,
                    jwtService.getAccessTokenExpirationSeconds()
            );
        } catch (io.jsonwebtoken.JwtException e) {
            throw new BadCredentialsException("Invalid refresh token", e);
        }
    }

    private LoginResponse buildLoginResponse(Operator operator) {
        AccessGroup ag = operator.getAccessGroup();
        String tenantId = ag != null ? ag.getId() : "";
        List<String> roles = extractRoles(operator);
        String defaultPortal = ag != null ? ag.getDefaultPortal().name() : "OPERATOR";
        String accessGroup = ag != null ? ag.getGroupName() : "";
        List<String> rulesets = buildRulesets(operator);

        String token = jwtService.generateAccessToken(
                operator.getOperatorId(), tenantId, roles, defaultPortal, accessGroup, rulesets);
        String refreshToken = jwtService.generateRefreshToken(operator.getOperatorId());

        String redirectTo = "STUDIO".equals(defaultPortal) ? "/studio" : "/portal";

        return new LoginResponse(token, refreshToken,
                jwtService.getAccessTokenExpirationSeconds(),
                operator.getOperatorId(), defaultPortal, redirectTo);
    }

    private List<String> extractRoles(Operator operator) {
        AccessGroup ag = operator.getAccessGroup();
        if (ag == null || ag.getRoles() == null) {
            return List.of();
        }
        return ag.getRoles().stream()
                .map(AccessRole::getRoleName)
                .toList();
    }

    private List<String> buildRulesets(Operator operator) {
        String rulesetName = operator.getRulesetName();
        String rulesetVersion = operator.getRulesetVersion();
        if (rulesetName != null && rulesetVersion != null) {
            return List.of(rulesetName + ":" + rulesetVersion);
        }
        return List.of();
    }
}
