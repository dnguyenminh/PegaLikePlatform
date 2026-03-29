package vn.com.fecredit.bpm.integration.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.integration.domain.integration.ServiceRestDefinition;
import vn.com.fecredit.bpm.integration.domain.integration.ServiceRestDefinition.*;

import java.util.*;
import java.util.stream.Collectors;

/**
 * Implementation of ServiceRestService — resolves Rule-Service-REST definitions
 * from the rules table and routes incoming requests to the specified executionActivity.
 *
 * <p>Requirements: A6.2, A25.1, A25.2
 */
@Service
public class ServiceRestServiceImpl implements ServiceRestService {

    private static final Logger log = LoggerFactory.getLogger(ServiceRestServiceImpl.class);
    private static final String RULE_TYPE_SERVICE_REST = "Rule-Service-REST";

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;

    public ServiceRestServiceImpl(RuleRepository ruleRepository, ObjectMapper objectMapper) {
        this.ruleRepository = ruleRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    public Optional<ServiceRestDefinition> resolveService(String servicePackage,
                                                           String serviceVersion,
                                                           String serviceName) {
        // Build the composite rule name: {servicePackage}.{serviceName}
        String ruleName = buildRuleName(servicePackage, serviceName);

        // Find matching Rule-Service-REST rules
        List<Rule> rules = ruleRepository.findForResolutionNoTenant(
                RULE_TYPE_SERVICE_REST, ruleName, servicePackage,
                List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN));

        return rules.stream()
                .filter(r -> matchesVersion(r, serviceVersion))
                .findFirst()
                .map(this::toServiceDefinition);
    }

    @Override
    public ServiceRestResponse invoke(String servicePackage,
                                      String serviceVersion,
                                      String serviceName,
                                      JsonNode requestBody,
                                      Map<String, String> requestHeaders) {
        long startTime = System.nanoTime();

        // 1. Resolve the service definition
        Optional<ServiceRestDefinition> optDef = resolveService(servicePackage, serviceVersion, serviceName);
        if (optDef.isEmpty()) {
            return notFoundResponse(servicePackage, serviceVersion, serviceName, startTime);
        }

        ServiceRestDefinition def = optDef.get();

        // 2. Validate HTTP method if provided in headers
        String incomingMethod = requestHeaders.getOrDefault("X-HTTP-Method", "");
        if (!incomingMethod.isEmpty() && def.httpMethod() != null
                && !incomingMethod.equalsIgnoreCase(def.httpMethod().name())) {
            return methodNotAllowedResponse(def, incomingMethod, startTime);
        }

        // 3. Execute the activity (simulated — real implementation delegates to ActivityEngine)
        try {
            JsonNode result = executeActivity(def, requestBody);

            Map<String, String> responseHeaders = new LinkedHashMap<>();
            responseHeaders.put("Content-Type",
                    def.produces() != null ? formatContentType(def.produces()) : "application/json");
            responseHeaders.put("X-Service-Name", def.serviceName());
            responseHeaders.put("X-Service-Version", def.serviceVersion());

            return new ServiceRestResponse(200, result, responseHeaders,
                    elapsed(startTime), def.serviceName());

        } catch (Exception e) {
            log.error("Service REST invocation failed [{}.{}.{}]: {}",
                    servicePackage, serviceVersion, serviceName, e.getMessage());
            return errorResponse(e, startTime, serviceName);
        }
    }

    @Override
    public List<ServiceRestDefinition> listServices() {
        List<Rule> rules = ruleRepository.findByRuleType(RULE_TYPE_SERVICE_REST);
        return rules.stream()
                .filter(r -> r.getStatus() == RuleStatus.AVAILABLE
                        || r.getStatus() == RuleStatus.CHECKED_IN)
                .map(this::toServiceDefinition)
                .collect(Collectors.toList());
    }

    // ── Internal helpers ───────────────────────────────────────────────────

    /**
     * Execute the activity referenced by the service definition.
     * In a full implementation, this delegates to the workflow ActivityEngine.
     * For now, it returns the request data wrapped in a response envelope.
     */
    JsonNode executeActivity(ServiceRestDefinition def, JsonNode requestBody) {
        ObjectNode response = objectMapper.createObjectNode();
        response.put("status", "success");
        response.put("executionActivity", def.executionActivity() != null ? def.executionActivity() : "");
        response.put("primaryPageClass", def.primaryPageClass() != null ? def.primaryPageClass() : "");

        if (requestBody != null && !requestBody.isNull()) {
            response.set("data", requestBody);
        } else {
            response.putObject("data");
        }

        return response;
    }

    ServiceRestDefinition toServiceDefinition(Rule rule) {
        JsonNode content = rule.getContent();

        String servicePackage = textOrDefault(content, "servicePackage", rule.getAppliesTo());
        String serviceVersion = textOrDefault(content, "serviceVersion", rule.getVersion());
        String serviceName = textOrDefault(content, "serviceName", rule.getName());
        String basePath = textOrDefault(content, "basePath", "/api/v1/" + serviceName);
        String method = textOrDefault(content, "httpMethod", "POST");
        String consumes = textOrDefault(content, "consumes", "APPLICATION_JSON");
        String produces = textOrDefault(content, "produces", "APPLICATION_JSON");
        String primaryPageClass = textOrDefault(content, "primaryPageClass", "");
        String executionActivity = textOrDefault(content, "executionActivity", "");
        String requestDT = textOrDefault(content, "requestDataTransform", null);
        String responseDT = textOrDefault(content, "responseDataTransform", null);
        String auth = textOrDefault(content, "authentication", "NONE");
        String description = textOrDefault(content, "description", "");

        List<String> privileges = parseStringList(content, "requiredPrivileges");
        RateLimitConfig rateLimiting = parseRateLimiting(content);

        return new ServiceRestDefinition(
                servicePackage,
                serviceVersion,
                serviceName,
                basePath,
                parseHttpMethod(method),
                parseContentType(consumes),
                parseContentType(produces),
                primaryPageClass,
                executionActivity,
                requestDT,
                responseDT,
                parseAuthType(auth),
                privileges,
                rateLimiting,
                description
        );
    }

    private boolean matchesVersion(Rule rule, String serviceVersion) {
        if (serviceVersion == null || serviceVersion.isBlank()) {
            return true; // No version filter — accept any
        }
        JsonNode content = rule.getContent();
        String ruleVersion = textOrDefault(content, "serviceVersion", "");
        return ruleVersion.isEmpty() || ruleVersion.equals(serviceVersion);
    }

    String buildRuleName(String servicePackage, String serviceName) {
        if (servicePackage == null || servicePackage.isBlank()) {
            return serviceName;
        }
        return servicePackage + "." + serviceName;
    }

    private ServiceRestResponse notFoundResponse(String pkg, String ver, String name, long startTime) {
        ObjectNode error = objectMapper.createObjectNode();
        error.put("error", "Service not found");
        error.put("servicePackage", pkg);
        error.put("serviceVersion", ver);
        error.put("serviceName", name);
        return new ServiceRestResponse(404, error, Map.of(), elapsed(startTime), name);
    }

    private ServiceRestResponse methodNotAllowedResponse(ServiceRestDefinition def,
                                                          String incomingMethod, long startTime) {
        ObjectNode error = objectMapper.createObjectNode();
        error.put("error", "Method not allowed");
        error.put("expected", def.httpMethod().name());
        error.put("received", incomingMethod);
        return new ServiceRestResponse(405, error, Map.of(), elapsed(startTime), def.serviceName());
    }

    private ServiceRestResponse errorResponse(Exception e, long startTime, String serviceName) {
        ObjectNode error = objectMapper.createObjectNode();
        error.put("error", e.getMessage());
        return new ServiceRestResponse(500, error, Map.of(), elapsed(startTime), serviceName);
    }

    private String formatContentType(ContentType ct) {
        return switch (ct) {
            case APPLICATION_JSON -> "application/json";
            case APPLICATION_XML -> "application/xml";
            case MULTIPART -> "multipart/form-data";
        };
    }

    private HttpMethod parseHttpMethod(String method) {
        try {
            return HttpMethod.valueOf(method.toUpperCase());
        } catch (IllegalArgumentException e) {
            return HttpMethod.POST;
        }
    }

    private ContentType parseContentType(String ct) {
        if (ct == null) return ContentType.APPLICATION_JSON;
        try {
            return ContentType.valueOf(ct.toUpperCase().replace("/", "_").replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return ContentType.APPLICATION_JSON;
        }
    }

    private AuthenticationType parseAuthType(String auth) {
        try {
            return AuthenticationType.valueOf(auth.toUpperCase());
        } catch (IllegalArgumentException e) {
            return AuthenticationType.NONE;
        }
    }

    private List<String> parseStringList(JsonNode content, String field) {
        if (content == null || !content.has(field) || !content.get(field).isArray()) {
            return List.of();
        }
        List<String> result = new ArrayList<>();
        content.get(field).forEach(node -> result.add(node.asText()));
        return result;
    }

    private RateLimitConfig parseRateLimiting(JsonNode content) {
        if (content == null || !content.has("rateLimiting")) {
            return null;
        }
        JsonNode rl = content.get("rateLimiting");
        return new RateLimitConfig(
                rl.has("requestsPerMinute") ? rl.get("requestsPerMinute").asInt(60) : 60,
                rl.has("burstSize") ? rl.get("burstSize").asInt(10) : 10
        );
    }

    private long elapsed(long startNanos) {
        return (System.nanoTime() - startNanos) / 1_000_000;
    }

    private String textOrDefault(JsonNode node, String field, String defaultValue) {
        if (node == null || !node.has(field)) return defaultValue;
        return node.get(field).asText(defaultValue);
    }
}
