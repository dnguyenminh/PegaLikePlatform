package vn.com.fecredit.bpm.security.domain.sso;

import java.util.Map;

/**
 * SAML 2.0 Authentication profile — Rule-Security-SAMLAuthProfile.
 *
 * <p>Stored in the rules table with rule_type = "Rule-Security-SAMLAuthProfile"
 * and JSONB content containing SAML IdP configuration.
 *
 * @param profileName       unique profile identifier (maps to Rule.name)
 * @param entityId          SP entity ID for this application
 * @param ssoUrl            IdP Single Sign-On URL
 * @param certificate       IdP X.509 certificate (PEM-encoded)
 * @param nameIdFormat      SAML NameID format (e.g., "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress")
 * @param attributeMappings mapping from SAML attributes to operator attributes
 * @param enabled           whether this profile is active
 *
 * @see <a href="requirements-A-rule-types-catalog.md §A27.4">Rule-Security-SAMLAuthProfile</a>
 */
public record SAMLAuthProfile(
        String profileName,
        String entityId,
        String ssoUrl,
        String certificate,
        String nameIdFormat,
        Map<String, String> attributeMappings,
        boolean enabled
) implements SSOProfile {

    @Override
    public SSOProtocol protocol() {
        return SSOProtocol.SAML;
    }
}
