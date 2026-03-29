package vn.com.fecredit.bpm.integration.controller;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.integration.domain.integration.ServiceRestDefinition;
import vn.com.fecredit.bpm.integration.service.ServiceRestResponse;
import vn.com.fecredit.bpm.integration.service.ServiceRestService;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * REST controller for Rule-Service-REST — exposes endpoints for external systems
 * to invoke BPM platform services and for developers to manage service definitions.
 *
 * <p>Requirements: A6.2, A25.1, A25.2
 */
@RestController
@RequestMapping("/api/v1/services/rest")
@CrossOrigin(origins = "*")
public class ServiceRestController {

    private final ServiceRestService serviceRestService;

    public ServiceRestController(ServiceRestService serviceRestService) {
        this.serviceRestService = serviceRestService;
    }

    /**
     * List all registered Rule-Service-REST definitions.
     */
    @GetMapping
    public ResponseEntity<List<ServiceRestDefinition>> listServices() {
        return ResponseEntity.ok(serviceRestService.listServices());
    }

    /**
     * Resolve a specific service definition by package, version, and name.
     */
    @GetMapping("/{servicePackage}/{serviceVersion}/{serviceName}")
    public ResponseEntity<ServiceRestDefinition> resolveService(
            @PathVariable String servicePackage,
            @PathVariable String serviceVersion,
            @PathVariable String serviceName) {
        return serviceRestService.resolveService(servicePackage, serviceVersion, serviceName)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Invoke a Rule-Service-REST endpoint.
     * External systems call this to execute the service's executionActivity.
     */
    @PostMapping("/{servicePackage}/{serviceVersion}/{serviceName}/invoke")
    public ResponseEntity<Map<String, Object>> invokeService(
            @PathVariable String servicePackage,
            @PathVariable String serviceVersion,
            @PathVariable String serviceName,
            @RequestBody(required = false) JsonNode requestBody,
            @RequestHeader Map<String, String> headers) {

        ServiceRestResponse response = serviceRestService.invoke(
                servicePackage, serviceVersion, serviceName,
                requestBody, headers);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("statusCode", response.statusCode());
        result.put("serviceName", response.serviceName());
        result.put("executionTimeMs", response.executionTimeMs());
        result.put("data", response.responseData());

        return ResponseEntity.status(response.statusCode())
                .headers(h -> response.headers().forEach(h::set))
                .body(result);
    }
}
