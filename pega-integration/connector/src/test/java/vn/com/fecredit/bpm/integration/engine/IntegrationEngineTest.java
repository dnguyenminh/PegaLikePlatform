package vn.com.fecredit.bpm.integration.engine;

import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;

import static org.assertj.core.api.Assertions.*;

class IntegrationEngineTest {

    ConnectorExecutor connectorExecutor;
    DataMapper dataMapper;
    ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    void setUp() {
        connectorExecutor = new ConnectorExecutor();
        dataMapper = new DataMapper(objectMapper);
    }

    // ── Retry Idempotency ───────────────────────────────────────────────

    @Test
    void connectorExecutor_shouldRetryUpTo3TimesOnFailure() {
        var connector = new ConnectorDefinition();
        connector.setName("test-retry");
        connector.setCircuitBreakerThreshold(50);

        AtomicInteger callCount = new AtomicInteger(0);

        var result = connectorExecutor.execute(connector, () -> {
            int count = callCount.incrementAndGet();
            if (count < 3) throw new RuntimeException("Simulated failure attempt " + count);
            return Map.of("success", true, "attempt", count);
        });

        // Should succeed on 3rd attempt
        assertThat(callCount.get()).isEqualTo(3);
        assertThat(result.get("success")).isEqualTo(true);
    }

    @Test
    void connectorExecutor_shouldReturnErrorAfterMaxRetries() {
        var connector = new ConnectorDefinition();
        connector.setName("test-max-retry");
        connector.setCircuitBreakerThreshold(50);

        AtomicInteger callCount = new AtomicInteger(0);

        var result = connectorExecutor.execute(connector, () -> {
            callCount.incrementAndGet();
            throw new RuntimeException("Always fails");
        });

        assertThat(result).containsKey("error");
        assertThat(result.get("success")).isEqualTo(false);
        // Max 3 attempts
        assertThat(callCount.get()).isLessThanOrEqualTo(3);
    }

    // ── CircuitBreaker State Transitions ───────────────────────────────

    @Test
    void circuitBreaker_shouldStartInClosedState() {
        var connector = new ConnectorDefinition();
        connector.setName("cb-test");
        connector.setCircuitBreakerThreshold(50);

        // Trigger one call to initialize CB
        connectorExecutor.execute(connector, () -> Map.of("success", true));

        assertThat(connectorExecutor.getCircuitBreakerState("cb-test"))
                .isEqualTo(CircuitBreaker.State.CLOSED);
    }

    @Test
    void circuitBreaker_shouldResetAfterReset() {
        var connector = new ConnectorDefinition();
        connector.setName("cb-reset-test");
        connector.setCircuitBreakerThreshold(50);

        // Trigger failures to potentially open CB
        for (int i = 0; i < 5; i++) {
            connectorExecutor.execute(connector, () -> { throw new RuntimeException("fail"); });
        }

        // Reset should bring it back to CLOSED
        connectorExecutor.resetCircuitBreaker("cb-reset-test");
        assertThat(connectorExecutor.getCircuitBreakerState("cb-reset-test"))
                .isEqualTo(CircuitBreaker.State.CLOSED);
    }

    // ── Data Mapping Preservation ───────────────────────────────────────

    @Test
    void dataMapper_shouldMapRequestFieldsCorrectly() throws Exception {
        String mappingRules = """
            [
              {"source": "customer.name", "target": "customerName", "transform": "UPPERCASE"},
              {"source": "customer.id", "target": "customerId", "transform": "TO_STRING"}
            ]
            """;

        Map<String, Object> clipboard = Map.of(
                "customer", Map.of("name", "john doe", "id", 42)
        );

        var result = dataMapper.mapRequest(clipboard, mappingRules);

        assertThat(result.get("customerName")).isEqualTo("JOHN DOE");
        assertThat(result.get("customerId")).isEqualTo("42");
    }

    @Test
    void dataMapper_shouldMapResponseFieldsCorrectly() throws Exception {
        String mappingRules = """
            [
              {"source": "data.firstName", "target": "pyFirstName"},
              {"source": "data.lastName", "target": "pyLastName"}
            ]
            """;

        Map<String, Object> connectorResponse = Map.of(
                "data", Map.of("firstName", "Alice", "lastName", "Smith")
        );

        var result = dataMapper.mapResponse(connectorResponse, mappingRules);

        assertThat(result.get("pyFirstName")).isEqualTo("Alice");
        assertThat(result.get("pyLastName")).isEqualTo("Smith");
    }

    @Test
    void dataMapper_shouldReturnOriginalDataWhenNoMappingRules() {
        Map<String, Object> data = Map.of("key", "value", "num", 123);
        var result = dataMapper.mapRequest(data, null);
        assertThat(result).isEqualTo(data);
    }

    @Test
    void dataMapper_shouldHandleNestedTargetPaths() throws Exception {
        String mappingRules = """
            [{"source": "id", "target": "pega.caseId"}]
            """;

        Map<String, Object> data = Map.of("id", "CASE-001");
        var result = dataMapper.mapRequest(data, mappingRules);

        @SuppressWarnings("unchecked")
        Map<String, Object> pega = (Map<String, Object>) result.get("pega");
        assertThat(pega).isNotNull();
        assertThat(pega.get("caseId")).isEqualTo("CASE-001");
    }
}
