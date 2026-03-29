package vn.com.fecredit.bpm.integration.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.integration.domain.integration.AuthConfig;
import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;
import vn.com.fecredit.bpm.integration.engine.connector.KafkaConnector;
import vn.com.fecredit.bpm.integration.engine.connector.RestConnector;
import vn.com.fecredit.bpm.integration.engine.connector.SqlConnector;

import java.util.List;
import java.util.Map;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for ConnectorServiceImpl.
 * Tests REST, SQL, and Kafka connector execution and testConnection.
 */
@ExtendWith(MockitoExtension.class)
class ConnectorServiceImplTest {

    @Mock
    private RuleRepository ruleRepository;
    @Mock
    private RestConnector restConnector;
    @Mock
    private SqlConnector sqlConnector;
    @Mock
    private KafkaConnector kafkaConnector;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private ConnectorServiceImpl connectorService;

    @BeforeEach
    void setUp() {
        connectorService = new ConnectorServiceImpl(
                ruleRepository, objectMapper, restConnector, sqlConnector, kafkaConnector);
    }

    // ── Helper methods ─────────────────────────────────────────────────────

    private Rule buildRule(String ruleType, String name, String appliesTo, JsonNode content) {
        Rule rule = new Rule();
        rule.setId(UUID.randomUUID());
        rule.setRuleType(ruleType);
        rule.setName(name);
        rule.setAppliesTo(appliesTo);
        rule.setVersion("01.01.01");
        rule.setStatus(RuleStatus.AVAILABLE);
        rule.setContent(content);
        rule.setTenantId(UUID.randomUUID());
        rule.setCreatedBy("test");
        return rule;
    }

    private ObjectNode restContent() {
        ObjectNode content = objectMapper.createObjectNode();
        content.put("serviceURL", "https://api.example.com");
        content.put("method", "GET");
        content.put("authType", "None");
        content.put("name", "test-rest");
        return content;
    }

    private ObjectNode sqlContent() {
        ObjectNode content = objectMapper.createObjectNode();
        content.put("databaseReference", "jdbc:postgresql://localhost:5432/testdb");
        content.put("sqlStatement", "SELECT * FROM users WHERE id = :userId");
        content.put("name", "test-sql");
        return content;
    }

    private ObjectNode kafkaContent() {
        ObjectNode content = objectMapper.createObjectNode();
        content.put("topicName", "bpm-events");
        content.put("cluster", "localhost:9092");
        content.put("keyProperty", "caseId");
        content.put("name", "test-kafka");
        return content;
    }

    // ── REST Connector Tests ───────────────────────────────────────────────

    @Nested
    @DisplayName("REST Connector")
    class RestConnectorTests {

        @Test
        @DisplayName("execute REST connector returns ConnectorResponse with status and data")
        void executeRestConnector() {
            Rule rule = buildRule("Rule-Connect-REST", "GetCustomer", "Data-Customer", restContent());
            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Connect-REST"), eq("GetCustomer"), eq("Data-Customer"), anyList()))
                    .thenReturn(List.of(rule));

            when(restConnector.execute(any(ConnectorDefinition.class), any(AuthConfig.class), anyMap()))
                    .thenReturn(Map.of("success", true, "statusCode", 200,
                            "body", Map.of("name", "Alice")));

            ConnectorResponse response = connectorService.execute(
                    "GetCustomer", "Data-Customer", Map.of("id", "123"));

            assertThat(response.statusCode()).isEqualTo(200);
            assertThat(response.responseData()).isNotNull();
            assertThat(response.responseData().get("success").asBoolean()).isTrue();
            assertThat(response.executionTimeMs()).isGreaterThanOrEqualTo(0);
        }

        @Test
        @DisplayName("testConnection for REST connector succeeds with valid serviceURL")
        void testRestConnection() {
            Rule rule = buildRule("Rule-Connect-REST", "GetCustomer", "Data-Customer", restContent());
            when(ruleRepository.findByRuleType("Rule-Connect-REST"))
                    .thenReturn(List.of(rule));

            when(restConnector.execute(any(ConnectorDefinition.class), any(AuthConfig.class), anyMap()))
                    .thenReturn(Map.of("success", true, "statusCode", 200));

            ConnectionTestResult result = connectorService.testConnection("GetCustomer");

            assertThat(result.success()).isTrue();
            assertThat(result.message()).contains("Connection successful");
            assertThat(result.latencyMs()).isGreaterThanOrEqualTo(0);
        }
    }

    // ── SQL Connector Tests ────────────────────────────────────────────────

    @Nested
    @DisplayName("SQL Connector")
    class SqlConnectorTests {

        @Test
        @DisplayName("execute SQL connector returns rows from query")
        void executeSqlConnector() {
            Rule rule = buildRule("Rule-Connect-SQL", "GetUsers", "Data-User", sqlContent());
            // REST lookup returns empty, SQL lookup returns the rule
            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Connect-REST"), eq("GetUsers"), eq("Data-User"), anyList()))
                    .thenReturn(List.of());
            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Connect-SQL"), eq("GetUsers"), eq("Data-User"), anyList()))
                    .thenReturn(List.of(rule));

            when(sqlConnector.execute(any(ConnectorDefinition.class), anyMap()))
                    .thenReturn(Map.of("success", true, "rows", List.of(Map.of("id", 1, "name", "Bob")),
                            "rowCount", 1));

            ConnectorResponse response = connectorService.execute(
                    "GetUsers", "Data-User", Map.of("userId", "1"));

            assertThat(response.statusCode()).isEqualTo(200);
            assertThat(response.responseData().get("success").asBoolean()).isTrue();
            assertThat(response.responseData().get("rowCount").asInt()).isEqualTo(1);
        }

        @Test
        @DisplayName("testConnection for SQL connector succeeds with valid databaseReference")
        void testSqlConnection() {
            Rule rule = buildRule("Rule-Connect-SQL", "GetUsers", "Data-User", sqlContent());
            when(ruleRepository.findByRuleType("Rule-Connect-REST")).thenReturn(List.of());
            when(ruleRepository.findByRuleType("Rule-Connect-SQL")).thenReturn(List.of(rule));

            when(sqlConnector.execute(any(ConnectorDefinition.class), anyMap()))
                    .thenReturn(Map.of("success", true));

            ConnectionTestResult result = connectorService.testConnection("GetUsers");

            assertThat(result.success()).isTrue();
            assertThat(result.message()).contains("SQL connection successful");
        }
    }

    // ── Kafka Connector Tests ──────────────────────────────────────────────

    @Nested
    @DisplayName("Kafka Connector")
    class KafkaConnectorTests {

        @Test
        @DisplayName("execute Kafka connector publishes message with keyProperty")
        void executeKafkaConnector() {
            Rule rule = buildRule("Rule-Connect-Kafka", "PublishEvent", "Work-Loan", kafkaContent());
            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Connect-REST"), eq("PublishEvent"), eq("Work-Loan"), anyList()))
                    .thenReturn(List.of());
            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Connect-SQL"), eq("PublishEvent"), eq("Work-Loan"), anyList()))
                    .thenReturn(List.of());
            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Connect-Kafka"), eq("PublishEvent"), eq("Work-Loan"), anyList()))
                    .thenReturn(List.of(rule));

            when(kafkaConnector.publish(any(ConnectorDefinition.class), anyMap()))
                    .thenReturn(Map.of("success", true, "topic", "bpm-events",
                            "partition", 0, "offset", 42L));

            ConnectorResponse response = connectorService.execute(
                    "PublishEvent", "Work-Loan",
                    Map.of("caseId", "C-10001", "event", "case.created"));

            assertThat(response.statusCode()).isEqualTo(200);
            assertThat(response.responseData().get("topic").asText()).isEqualTo("bpm-events");
        }

        @Test
        @DisplayName("testConnection for Kafka validates config presence")
        void testKafkaConnection() {
            Rule rule = buildRule("Rule-Connect-Kafka", "PublishEvent", "Work-Loan", kafkaContent());
            when(ruleRepository.findByRuleType("Rule-Connect-REST")).thenReturn(List.of());
            when(ruleRepository.findByRuleType("Rule-Connect-SQL")).thenReturn(List.of());
            when(ruleRepository.findByRuleType("Rule-Connect-Kafka")).thenReturn(List.of(rule));

            ConnectionTestResult result = connectorService.testConnection("PublishEvent");

            assertThat(result.success()).isTrue();
            assertThat(result.message()).contains("Kafka config valid");
            assertThat(result.message()).contains("bpm-events");
        }
    }

    // ── Error / Edge Case Tests ────────────────────────────────────────────

    @Nested
    @DisplayName("Error handling")
    class ErrorTests {

        @Test
        @DisplayName("execute returns 404 when connector rule not found")
        void executeNotFound() {
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                    .thenReturn(List.of());

            ConnectorResponse response = connectorService.execute(
                    "NonExistent", "Data-Customer", Map.of());

            assertThat(response.statusCode()).isEqualTo(404);
            assertThat(response.responseData().get("error").asText())
                    .contains("Connector rule not found");
        }

        @Test
        @DisplayName("testConnection returns failure when rule not found")
        void testConnectionNotFound() {
            when(ruleRepository.findByRuleType(anyString())).thenReturn(List.of());

            ConnectionTestResult result = connectorService.testConnection("NonExistent");

            assertThat(result.success()).isFalse();
            assertThat(result.message()).contains("Connector rule not found");
        }

        @Test
        @DisplayName("execute handles connector exception gracefully")
        void executeHandlesException() {
            Rule rule = buildRule("Rule-Connect-REST", "FailConnector", "Data-X", restContent());
            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Connect-REST"), eq("FailConnector"), eq("Data-X"), anyList()))
                    .thenReturn(List.of(rule));

            when(restConnector.execute(any(), any(), anyMap()))
                    .thenThrow(new RuntimeException("Connection refused"));

            ConnectorResponse response = connectorService.execute(
                    "FailConnector", "Data-X", Map.of());

            assertThat(response.statusCode()).isEqualTo(500);
            assertThat(response.responseData().has("error")).isTrue();
        }
    }

    // ── Record Tests ───────────────────────────────────────────────────────

    @Nested
    @DisplayName("Response records")
    class RecordTests {

        @Test
        @DisplayName("ConnectorResponse record holds all fields correctly")
        void connectorResponseRecord() {
            JsonNode data = objectMapper.createObjectNode().put("key", "value");
            ConnectorResponse response = new ConnectorResponse(200, data, Map.of("X-Req-Id", "abc"), 150);

            assertThat(response.statusCode()).isEqualTo(200);
            assertThat(response.responseData().get("key").asText()).isEqualTo("value");
            assertThat(response.headers()).containsEntry("X-Req-Id", "abc");
            assertThat(response.executionTimeMs()).isEqualTo(150);
        }

        @Test
        @DisplayName("ConnectionTestResult record holds all fields correctly")
        void connectionTestResultRecord() {
            ConnectionTestResult result = new ConnectionTestResult(true, "OK", 42);

            assertThat(result.success()).isTrue();
            assertThat(result.message()).isEqualTo("OK");
            assertThat(result.latencyMs()).isEqualTo(42);
        }
    }
}
