package vn.com.fecredit.bpm.security.domain.sso;

import java.util.List;
import java.util.Map;

/**
 * OpenID Connect SSO profile — Rule-Security-OIDCProfile.
 *
 * <p>Stored in the rules table with rule_type = "Rule-Security-OIDCProfile"
 * and JSONB content containing OIDC configuration.
 *
 * @param profileName   unique profile identifier (maps to Rule.name)
 * @param issuerUrl     OIDC issuer URL (e.g., "https://accounts.google.com")
 * @param clientId      OAuth2 client ID registered with the IdP
 * @param clientSecret  OAuth2 client secret (encrypted at rest)
 * @param scopes        requested scopes (e.g., ["openid", "profile", "email"])
 * @param claimMappings mapping from OIDC claims to operator attributes
 *                      (e.g., {"sub" → "operatorId", "email" → "email"})
 * @param redirectUri   callback URI after authentication
 * @param enabled       whether this profile is active
 *
 * @see <a href="requirements-A-rule-types-catalog.md §A27.2">Rule-Security-OIDCProfile</a>
 */
public record OIDCProfile(
        String profileName,
        String issuerUrl,
        String clientId,
        String clientSecret,
        List<String> scopes,
        Map<String, String> claimMappings,
        String redirectUri,
        boolean enabled
) implements SSOProfile {

    @Override
    public SSOProtocol protocol() {
        return SSOProtocol.OIDC;
    }
}
