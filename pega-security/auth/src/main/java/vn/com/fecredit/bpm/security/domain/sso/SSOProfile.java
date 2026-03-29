package vn.com.fecredit.bpm.security.domain.sso;

import java.util.List;
import java.util.Map;

/**
 * Sealed interface representing SSO authentication profiles.
 * Each profile type is stored as a Rule in the rules table with JSONB content.
 *
 * <ul>
 *   <li>{@link OIDCProfile} — Rule-Security-OIDCProfile (OpenID Connect)</li>
 *   <li>{@link OAuthProvider} — Rule-Security-OAuthProvider (OAuth2)</li>
 *   <li>{@link SAMLAuthProfile} — Rule-Security-SAMLAuthProfile (SAML 2.0)</li>
 * </ul>
 *
 * @see <a href="requirements-A-rule-types-catalog.md §A27">Security Profiles & SSO</a>
 */
public sealed interface SSOProfile permits OIDCProfile, OAuthProvider, SAMLAuthProfile {

    /** Unique profile name (maps to Rule.name). */
    String profileName();

    /** The SSO protocol type. */
    SSOProtocol protocol();

    /** Whether this profile is enabled. */
    boolean enabled();

    /** The rule type string used in the rules table. */
    default String ruleType() {
        return switch (this) {
            case OIDCProfile _ -> RuleTypes.OIDC_PROFILE;
            case OAuthProvider _ -> RuleTypes.OAUTH_PROVIDER;
            case SAMLAuthProfile _ -> RuleTypes.SAML_AUTH_PROFILE;
        };
    }

    /** SSO protocol enum. */
    enum SSOProtocol { OIDC, OAUTH2, SAML }

    /** Rule type constants for SSO profiles. */
    final class RuleTypes {
        public static final String OIDC_PROFILE = "Rule-Security-OIDCProfile";
        public static final String OAUTH_PROVIDER = "Rule-Security-OAuthProvider";
        public static final String SAML_AUTH_PROFILE = "Rule-Security-SAMLAuthProfile";

        private RuleTypes() {}
    }
}
