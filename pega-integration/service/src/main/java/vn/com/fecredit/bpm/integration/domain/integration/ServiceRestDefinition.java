package vn.com.fecredit.bpm.integration.domain.integration;

import java.util.List;

/**
 * Domain model for Rule-Service-REST JSONB content.
 * Defines a REST API endpoint exposed to external systems.
 *
 * <p>Unlike Rule-Connect-REST (outbound), Rule-Service-REST is inbound:
 * it receives requests from external callers, routes them to an executionActivity,
 * and returns the response.
 *
 * @param servicePackage        logical grouping (e.g. "LoanServices")
 * @param serviceVersion        version string (e.g. "v1")
 * @param serviceName           unique service name within the package
 * @param basePath              REST endpoint path (must start with /api/)
 * @param httpMethod            HTTP method: GET, POST, PUT, PATCH, DELETE
 * @param consumes              accepted content type (APPLICATION_JSON, APPLICATION_XML, MULTIPART)
 * @param produces              response content type (APPLICATION_JSON, APPLICATION_XML)
 * @param primaryPageClass      the class used as the primary data page for request processing
 * @param executionActivity     the Activity rule invoked to handle the request
 * @param requestDataTransform  optional Data Transform to map request body → clipboard
 * @param responseDataTransform optional Data Transform to map clipboard → response body
 * @param authentication        required auth type: NONE, BASIC, BEARER, OAUTH2, API_KEY
 * @param requiredPrivileges    privilege tokens the caller must possess
 * @param rateLimiting          optional rate limiting configuration
 * @param description           human-readable description
 */
public record ServiceRestDefinition(
        String servicePackage,
        String serviceVersion,
        String serviceName,
        String basePath,
        HttpMethod httpMethod,
        ContentType consumes,
        ContentType produces,
        String primaryPageClass,
        String executionActivity,
        String requestDataTransform,
        String responseDataTransform,
        AuthenticationType authentication,
        List<String> requiredPrivileges,
        RateLimitConfig rateLimiting,
        String description
) {

    public enum HttpMethod {
        GET, POST, PUT, PATCH, DELETE
    }

    public enum ContentType {
        APPLICATION_JSON, APPLICATION_XML, MULTIPART
    }

    public enum AuthenticationType {
        NONE, BASIC, BEARER, OAUTH2, API_KEY
    }

    /**
     * Rate limiting configuration for the exposed service endpoint.
     *
     * @param requestsPerMinute max requests per minute
     * @param burstSize         burst size for token bucket
     */
    public record RateLimitConfig(int requestsPerMinute, int burstSize) {}
}
