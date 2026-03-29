package vn.com.fecredit.bpm.integration.domain.integration;

/**
 * Sealed interface for connector authentication configuration.
 */
public sealed interface AuthConfig
        permits AuthConfig.NoAuth,
                AuthConfig.BasicAuth,
                AuthConfig.OAuth2Auth,
                AuthConfig.ApiKeyAuth,
                AuthConfig.CertAuth {

    record NoAuth() implements AuthConfig {}

    record BasicAuth(String username, String password) implements AuthConfig {}

    record OAuth2Auth(
            String tokenUrl,
            String clientId,
            String clientSecret,
            String scope,
            String grantType
    ) implements AuthConfig {}

    record ApiKeyAuth(String headerName, String apiKey) implements AuthConfig {}

    record CertAuth(String keystorePath, String keystorePassword, String alias) implements AuthConfig {}
}
