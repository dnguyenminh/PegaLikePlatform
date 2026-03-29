package vn.com.fecredit.bpm.security.domain.sso;

import java.util.List;

/**
 * OAuth2 Provider profile — Rule-Security-OAuthProvider.
 *
 * <p>Stored in the rules table with rule_type = "Rule-Security-OAuthProvider"
 * and JSONB content containing OAuth2 provider configuration.
 *
 * @param profileName      unique profile identifier (maps to Rule.name)
 * @param authorizationUrl authorization endpoint URL
 * @param tokenUrl         token endpoint URL
 * @param clientId         OAuth2 client ID
 * @param clientSecret     OAuth2 client secret (encrypted at rest)
 * @param grantType        OAuth2 grant type (AUTHORIZATION_CODE, CLIENT_CREDENTIALS, etc.)
 * @param scopes           requested scopes
 * @param enabled          whether this provider is active
 *
 * @see <a href="requirements-A-rule-types-catalog.md §A27.3">Rule-Security-OAuthProvider</a>
 */
public record OAuthProvider(
        String profileName,
        String authorizationUrl,
        String tokenUrl,
        String clientId,
        String clientSecret,
        GrantType grantType,
        List<String> scopes,
        boolean enabled
) implements SSOProfile {

    @Override
    public SSOProtocol protocol() {
        return SSOProtocol.OAUTH2;
    }

    /** Supported OAuth2 grant types. */
    public enum GrantType {
        AUTHORIZATION_CODE,
        CLIENT_CREDENTIALS,
        IMPLICIT,
        RESOURCE_OWNER_PASSWORD
    }
}
