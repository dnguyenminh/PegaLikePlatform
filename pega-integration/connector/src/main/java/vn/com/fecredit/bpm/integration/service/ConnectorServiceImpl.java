package vn.com.fecredit.bpm.integration.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerConfig;
import io.github.resilience4j.retry.Retry;
import io.github.resilience4j.retry.RetryConfig;
import io.github.resilience4j.timelimiter.TimeLimiter;
import io.github.resilience4j.timelimiter.TimeLimiterConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.integration.domain.integration.AuthConfig;
import vn.com.fecredit.bpm.integration.engine.connector.KafkaConnector;
import vn.com.fecredit.bpm.integration.engine.connector.RestConnector;
import vn.com.fecredit.bpm.integration.engine.connector.SqlConnector;
import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;

import java.time.Duration;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.function.Supplier;

/**
 * Implementation of ConnectorService that executes connectors (REST, SQL, Kafka)
 * defined as Rules in the rules table, with Resilience4j protection.
 *
 * <p>Resilience4j configuration per A6.4:
 * <ul>
 *   <li>Circuit Breaker: 50% failure rate threshold</li>
 *   <li>Retry: 3 max attempts</li>
 *   <li>TimeLimiter: 10 second timeout</li>
 * </ul>
 */
@Service
public class ConnectorServiceImpl implements ConnectorService {

    private static final Logger log = LoggerFactory.getLogger(ConnectorServiceImpl.class);

    private static final String RULE_TYPE_CONNECT_REST = "Rule-Connect-REST";
    private static final String RULE_TYPE_CONNECT_SQL = "Rule-Connect-SQL";
    private static final String RULE_TYPE_CONNECT_KAFKA = "Rule-Connect-Kafka";

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;
    private final RestConnector restConnector;
    private final SqlConnector sqlConnector;
    private final KafkaConnector kafkaConnector;

    // Resilience4j instances per connector name
    private final ConcurrentHashMap<String, CircuitBreaker> circuitBreakers = new ConcurrentHashMap<>();
    private final ConcurrentHashMap<String, Retry> retries = new ConcurrentHashMap<>();

    private final TimeLimiter timeLimiter = TimeLimiter.of(
            TimeLimiterConfig.custom()
                    .timeoutDuration(Duration.ofSeconds(10)) // A6.4: 10s timeout
                    .build()
    );

    public ConnectorServiceImpl(RuleRepository ruleRepository,
                                ObjectMapper objectMapper,
                                RestConnector restConnector,
                                SqlConnector sqlConnector,
                                KafkaConnector kafkaConnector) {
        this.ruleRepository = ruleRepository;
        this.objectMapper = objectMapper;
        this.restConnector = restConnector;
        this.sqlConnector = sqlConnector;
        this.kafkaConnector = kafkaConnector;
    }

    @Override
    public ConnectorResponse execute(String connectorRuleName, String className,
                                     Map<String, Object> requestData) {
        long startTime = System.nanoTime();

        // Resolve the connector rule from the rules table
        Rule rule = resolveConnectorRule(connectorRuleName, className);
        if (rule == null) {
            return new ConnectorResponse(404,
                    toJsonNode(Map.of("error", "Connector rule not found: " + connectorRuleName)),
                    Map.of(), elapsed(startTime));
        }

        String connectorType = detectConnectorType(rule);
        JsonNode content = rule.getContent();

        // Execute with Resilience4j wrapping
        try {
            Map<String, Object> result = executeWithResilience(connectorRuleName, () ->
                    switch (connectorType) {
                        case "REST" -> executeRest(content, requestData);
                        case "SQL" -> executeSql(content, requestData);
                        case "Kafka" -> executeKafka(content, requestData);
                        default -> Map.of("success", false,
                                "error", "Unsupported connector type: " + connectorType);
                    }
            );

            int statusCode = extractStatusCode(result, connectorType);
            Map<String, String> headers = extractHeaders(result);
            JsonNode responseData = toJsonNode(result);

            return new ConnectorResponse(statusCode, responseData, headers, elapsed(startTime));

        } catch (Exception e) {
            log.error("Connector execution failed [{}]: {}", connectorRuleName, e.getMessage());
            return new ConnectorResponse(500,
                    toJsonNode(Map.of("error", e.getMessage())),
                    Map.of(), elapsed(startTime));
        }
    }

    @Override
    public ConnectionTestResult testConnection(String connectorRuleName) {
        long startTime = System.nanoTime();

        // Find the rule without requiring className (test uses any matching rule)
        Rule rule = resolveConnectorRuleByName(connectorRuleName);
        if (rule == null) {
            return new ConnectionTestResult(false,
                    "Connector rule not found: " + connectorRuleName, elapsed(startTime));
        }

        String connectorType = detectConnectorType(rule);
        JsonNode content = rule.getContent();

        try {
            return switch (connectorType) {
                case "REST" -> testRestConnection(content, startTime);
                case "SQL" -> testSqlConnection(content, startTime);
                case "Kafka" -> testKafkaConnection(content, startTime);
                default -> new ConnectionTestResult(false,
                        "Unsupported connector type: " + connectorType, elapsed(startTime));
            };
        } catch (Exception e) {
            return new ConnectionTestResult(false, e.getMessage(), elapsed(startTime));
        }
    }

    // ── Resilience4j wrapping ──────────────────────────────────────────────

    /**
     * Execute a connector call wrapped with Circuit Breaker (50%), Retry (3), TimeLimiter (10s).
     */
    Map<String, Object> executeWithResilience(String connectorName,
                                              java.util.concurrent.Callable<Map<String, Object>> call) {
        CircuitBreaker cb = circuitBreakers.computeIfAbsent(connectorName, k ->
                CircuitBreaker.of(k, CircuitBreakerConfig.custom()
                        .failureRateThreshold(50)  // A6.4: 50% failure rate
                        .waitDurationInOpenState(Duration.ofSeconds(30))
                        .slidingWindowSize(10)
                        .build())
        );

        Retry retry = retries.computeIfAbsent(connectorName, k ->
                Retry.of(k, RetryConfig.custom()
                        .maxAttempts(3)  // A6.4: 3 retry attempts
                        .waitDuration(Duration.ofMillis(500))
                        .retryExceptions(Exception.class)
                        .build())
        );

        var executor = Executors.newVirtualThreadPerTaskExecutor();
        Supplier<Map<String, Object>> decorated =
                Retry.decorateSupplier(retry,
                        CircuitBreaker.decorateSupplier(cb, () -> {
                            try {
                                return timeLimiter.executeFutureSupplier(
                                        () -> executor.submit(call));
                            } catch (Exception e) {
                                throw new RuntimeException(e);
                            }
                        }));
        return decorated.get();
    }

    // ── REST Connector execution ───────────────────────────────────────────

    private Map<String, Object> executeRest(JsonNode content, Map<String, Object> requestData) {
        ConnectorDefinition cd = buildRestConnectorDef(content);
        AuthConfig authConfig = parseAuthConfig(content);
        return restConnector.execute(cd, authConfig, requestData != null ? requestData : Map.of());
    }

    private ConnectionTestResult testRestConnection(JsonNode content, long startTime) {
        String serviceURL = textOrDefault(content, "serviceURL", "");
        if (serviceURL.isBlank()) {
            return new ConnectionTestResult(false, "No serviceURL configured", elapsed(startTime));
        }
        try {
            // Simple HEAD/GET to verify connectivity
            ConnectorDefinition cd = buildRestConnectorDef(content);
            cd.setHttpMethod("GET");
            AuthConfig authConfig = parseAuthConfig(content);
            Map<String, Object> result = restConnector.execute(cd, authConfig, Map.of());
            boolean success = Boolean.TRUE.equals(result.get("success"));
            return new ConnectionTestResult(success,
                    success ? "Connection successful" : "Connection failed: " + result.get("error"),
                    elapsed(startTime));
        } catch (Exception e) {
            return new ConnectionTestResult(false, e.getMessage(), elapsed(startTime));
        }
    }

    private ConnectorDefinition buildRestConnectorDef(JsonNode content) {
        ConnectorDefinition cd = new ConnectorDefinition();
        cd.setName(textOrDefault(content, "name", "rest-connector"));
        cd.setConnectorType("REST");
        cd.setBaseUrl(textOrDefault(content, "serviceURL", ""));
        cd.setHttpMethod(textOrDefault(content, "method", "GET"));
        cd.setRequestPath(textOrDefault(content, "requestPath", ""));
        cd.setAuthType(textOrDefault(content, "authType", "None"));
        cd.setConnectionTimeoutMs(intOrDefault(content, "connectionTimeoutMs", 5000));
        cd.setReadTimeoutMs(intOrDefault(content, "readTimeoutMs", 10000));

        if (content.has("requestMapping")) {
            cd.setRequestBodyTemplateJson(content.get("requestMapping").toString());
        }
        if (content.has("responseMapping")) {
            cd.setResponseMappingJson(content.get("responseMapping").toString());
        }
        if (content.has("headers")) {
            cd.setHeadersJson(content.get("headers").toString());
        }
        if (content.has("authConfig")) {
            cd.setAuthConfigJson(content.get("authConfig").toString());
        }
        return cd;
    }

    // ── SQL Connector execution ────────────────────────────────────────────

    private Map<String, Object> executeSql(JsonNode content, Map<String, Object> requestData) {
        ConnectorDefinition cd = buildSqlConnectorDef(content);
        return sqlConnector.execute(cd, requestData != null ? requestData : Map.of());
    }

    private ConnectionTestResult testSqlConnection(JsonNode content, long startTime) {
        String dbRef = textOrDefault(content, "databaseReference", "");
        if (dbRef.isBlank()) {
            return new ConnectionTestResult(false, "No databaseReference configured", elapsed(startTime));
        }
        try {
            ConnectorDefinition cd = buildSqlConnectorDef(content);
            cd.setSqlQuery("SELECT 1");
            Map<String, Object> result = sqlConnector.execute(cd, Map.of());
            boolean success = Boolean.TRUE.equals(result.get("success"));
            return new ConnectionTestResult(success,
                    success ? "SQL connection successful" : "SQL connection failed",
                    elapsed(startTime));
        } catch (Exception e) {
            return new ConnectionTestResult(false, e.getMessage(), elapsed(startTime));
        }
    }

    private ConnectorDefinition buildSqlConnectorDef(JsonNode content) {
        ConnectorDefinition cd = new ConnectorDefinition();
        cd.setName(textOrDefault(content, "name", "sql-connector"));
        cd.setConnectorType("SQL");
        cd.setBaseUrl(textOrDefault(content, "databaseReference", ""));
        cd.setDataSourceName(textOrDefault(content, "databaseReference", ""));
        cd.setSqlQuery(textOrDefault(content, "sqlStatement", ""));
        return cd;
    }

    // ── Kafka Connector execution ──────────────────────────────────────────

    private Map<String, Object> executeKafka(JsonNode content, Map<String, Object> requestData) {
        ConnectorDefinition cd = buildKafkaConnectorDef(content);
        // Inject key from keyProperty if specified
        Map<String, Object> data = requestData != null ? new LinkedHashMap<>(requestData) : new LinkedHashMap<>();
        String keyProperty = textOrDefault(content, "keyProperty", "");
        if (!keyProperty.isBlank() && data.containsKey(keyProperty)) {
            data.put("key", data.get(keyProperty));
        }
        return kafkaConnector.publish(cd, data);
    }

    private ConnectionTestResult testKafkaConnection(JsonNode content, long startTime) {
        String topic = textOrDefault(content, "topicName", "");
        if (topic.isBlank()) {
            return new ConnectionTestResult(false, "No topicName configured", elapsed(startTime));
        }
        String cluster = textOrDefault(content, "cluster", "localhost:9092");
        // For Kafka, we can only verify config is present — actual broker check
        // would require admin client which is heavyweight for a test
        return new ConnectionTestResult(true,
                "Kafka config valid: topic=" + topic + ", cluster=" + cluster,
                elapsed(startTime));
    }

    private ConnectorDefinition buildKafkaConnectorDef(JsonNode content) {
        ConnectorDefinition cd = new ConnectorDefinition();
        cd.setName(textOrDefault(content, "name", "kafka-connector"));
        cd.setConnectorType("Kafka");
        cd.setKafkaTopic(textOrDefault(content, "topicName", ""));
        cd.setKafkaBootstrapServers(textOrDefault(content, "cluster", "localhost:9092"));

        // retryPolicy from content
        if (content.has("retryPolicy")) {
            cd.setRetryPolicyJson(content.get("retryPolicy").toString());
        }
        return cd;
    }

    // ── Rule resolution helpers ────────────────────────────────────────────

    private Rule resolveConnectorRule(String ruleName, String className) {
        // Try each connector rule type
        for (String ruleType : List.of(RULE_TYPE_CONNECT_REST, RULE_TYPE_CONNECT_SQL, RULE_TYPE_CONNECT_KAFKA)) {
            List<Rule> rules = ruleRepository.findForResolutionNoTenant(
                    ruleType, ruleName, className,
                    List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN));
            if (!rules.isEmpty()) {
                return rules.getFirst(); // Highest version first (ORDER BY version DESC)
            }
        }
        return null;
    }

    private Rule resolveConnectorRuleByName(String ruleName) {
        // Search across all connector types without className constraint
        for (String ruleType : List.of(RULE_TYPE_CONNECT_REST, RULE_TYPE_CONNECT_SQL, RULE_TYPE_CONNECT_KAFKA)) {
            List<Rule> rules = ruleRepository.findByRuleType(ruleType);
            Optional<Rule> match = rules.stream()
                    .filter(r -> r.getName().equals(ruleName))
                    .filter(r -> r.getStatus() == RuleStatus.AVAILABLE || r.getStatus() == RuleStatus.CHECKED_IN)
                    .findFirst();
            if (match.isPresent()) {
                return match.get();
            }
        }
        return null;
    }

    // ── Auth parsing ───────────────────────────────────────────────────────

    @SuppressWarnings("unchecked")
    private AuthConfig parseAuthConfig(JsonNode content) {
        String authType = textOrDefault(content, "authType", "None");
        JsonNode authCfg = content.get("authConfig");

        return switch (authType) {
            case "Basic" -> {
                if (authCfg != null) {
                    yield new AuthConfig.BasicAuth(
                            textOrDefault(authCfg, "username", ""),
                            textOrDefault(authCfg, "password", ""));
                }
                yield new AuthConfig.NoAuth();
            }
            case "OAuth2" -> {
                if (authCfg != null) {
                    yield new AuthConfig.OAuth2Auth(
                            textOrDefault(authCfg, "tokenUrl", ""),
                            textOrDefault(authCfg, "clientId", ""),
                            textOrDefault(authCfg, "clientSecret", ""),
                            textOrDefault(authCfg, "scope", ""),
                            textOrDefault(authCfg, "grantType", "client_credentials"));
                }
                yield new AuthConfig.NoAuth();
            }
            case "APIKey" -> {
                if (authCfg != null) {
                    yield new AuthConfig.ApiKeyAuth(
                            textOrDefault(authCfg, "headerName", "X-API-Key"),
                            textOrDefault(authCfg, "apiKey", ""));
                }
                yield new AuthConfig.NoAuth();
            }
            default -> new AuthConfig.NoAuth();
        };
    }

    // ── Utility helpers ────────────────────────────────────────────────────

    private String detectConnectorType(Rule rule) {
        return switch (rule.getRuleType()) {
            case RULE_TYPE_CONNECT_REST -> "REST";
            case RULE_TYPE_CONNECT_SQL -> "SQL";
            case RULE_TYPE_CONNECT_KAFKA -> "Kafka";
            default -> {
                // Fallback: check content for connectorType field
                JsonNode ct = rule.getContent().get("connectorType");
                yield ct != null ? ct.asText("REST") : "REST";
            }
        };
    }

    private int extractStatusCode(Map<String, Object> result, String connectorType) {
        if (result.containsKey("statusCode")) {
            return ((Number) result.get("statusCode")).intValue();
        }
        boolean success = Boolean.TRUE.equals(result.get("success"));
        return success ? 200 : 500;
    }

    @SuppressWarnings("unchecked")
    private Map<String, String> extractHeaders(Map<String, Object> result) {
        Object h = result.get("headers");
        if (h instanceof Map<?, ?> map) {
            Map<String, String> headers = new LinkedHashMap<>();
            map.forEach((k, v) -> headers.put(String.valueOf(k), String.valueOf(v)));
            return headers;
        }
        return Map.of();
    }

    private JsonNode toJsonNode(Map<String, Object> data) {
        return objectMapper.valueToTree(data);
    }

    private long elapsed(long startNanos) {
        return (System.nanoTime() - startNanos) / 1_000_000;
    }

    private String textOrDefault(JsonNode node, String field, String defaultValue) {
        if (node == null || !node.has(field)) return defaultValue;
        return node.get(field).asText(defaultValue);
    }

    private int intOrDefault(JsonNode node, String field, int defaultValue) {
        if (node == null || !node.has(field)) return defaultValue;
        return node.get(field).asInt(defaultValue);
    }
}
