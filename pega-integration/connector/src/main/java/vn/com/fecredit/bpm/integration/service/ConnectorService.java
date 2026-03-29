package vn.com.fecredit.bpm.integration.service;

import java.util.Map;

/**
 * Service for executing connectors (REST, SQL, Kafka...) defined as Rules,
 * and testing connections before use.
 */
public interface ConnectorService {

    /**
     * Execute a connector by its Rule name and target class.
     *
     * @param connectorRuleName the name of the connector rule
     * @param className         the class the connector applies to
     * @param requestData       input data for the connector
     * @return ConnectorResponse with status, data, headers, and timing
     */
    ConnectorResponse execute(String connectorRuleName, String className,
                              Map<String, Object> requestData);

    /**
     * Test a connector's connection without executing business logic.
     *
     * @param connectorRuleName the name of the connector rule to test
     * @return ConnectionTestResult with success flag, message, and latency
     */
    ConnectionTestResult testConnection(String connectorRuleName);
}
