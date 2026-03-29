package vn.com.fecredit.bpm.integration.service;

import com.fasterxml.jackson.databind.JsonNode;
import vn.com.fecredit.bpm.integration.domain.integration.ServiceRestDefinition;

import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Service for Rule-Service-REST — exposes REST API endpoints to external systems.
 *
 * <p>This is the inbound counterpart of ConnectorService (outbound).
 * It resolves Rule-Service-REST definitions from the rules table,
 * then routes incoming requests to the specified executionActivity.
 *
 * <p>Requirements: A6.2, A25.1, A25.2
 */
public interface ServiceRestService {

    /**
     * Resolve a Rule-Service-REST definition by service package, version, and name.
     *
     * @param servicePackage the service package (logical grouping)
     * @param serviceVersion the service version (e.g. "v1")
     * @param serviceName    the service name
     * @return the service definition if found
     */
    Optional<ServiceRestDefinition> resolveService(String servicePackage,
                                                    String serviceVersion,
                                                    String serviceName);

    /**
     * Invoke a Rule-Service-REST endpoint: resolve the service definition,
     * apply request data transform, execute the activity, apply response
     * data transform, and return the result.
     *
     * @param servicePackage the service package
     * @param serviceVersion the service version
     * @param serviceName    the service name
     * @param requestBody    the incoming request payload
     * @param requestHeaders incoming HTTP headers
     * @return ServiceRestResponse with status, data, headers, and timing
     */
    ServiceRestResponse invoke(String servicePackage,
                               String serviceVersion,
                               String serviceName,
                               JsonNode requestBody,
                               Map<String, String> requestHeaders);

    /**
     * List all registered Rule-Service-REST definitions.
     *
     * @return list of service definitions
     */
    List<ServiceRestDefinition> listServices();
}
