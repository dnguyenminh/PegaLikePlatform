package vn.com.fecredit.bpm.integration.domain.integration;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Connector definition - equivalent to Pega's Connect-REST, Connect-SOAP, Connect-SQL.
 * Defines external system integration endpoints.
 */
@Entity
@Table(name = "connector_definition")
public class ConnectorDefinition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 500)
    private String description;

    /** Connector type: REST, SOAP, SQL, Kafka, gRPC, File */
    @Column(nullable = false)
    private String connectorType = "REST";

    /** Base URL for REST/SOAP connectors */
    private String baseUrl;

    /** HTTP method for REST: GET, POST, PUT, DELETE, PATCH */
    private String httpMethod = "GET";

    /** Request path (relative to baseUrl) */
    private String requestPath;

    /**
     * JSON headers: [{"name": "Content-Type", "value": "application/json"}]
     */
    @Column(columnDefinition = "TEXT")
    private String headersJson;

    /** JSON request body template */
    @Column(columnDefinition = "TEXT")
    private String requestBodyTemplateJson;

    /** JSON response mapping: [{source, target, transform}] */
    @Column(columnDefinition = "TEXT")
    private String responseMappingJson;

    /** Authentication type: None, Basic, Bearer, OAuth2, APIKey */
    @Column(nullable = false)
    private String authType = "None";

    /** Authentication configuration as JSON */
    @Column(columnDefinition = "TEXT")
    private String authConfigJson;

    /** Connection timeout in milliseconds */
    private int connectionTimeoutMs = 5000;

    /** Read timeout in milliseconds */
    private int readTimeoutMs = 30000;

    /** Whether to enable circuit breaker */
    private boolean circuitBreakerEnabled = true;

    /** Circuit breaker failure rate threshold (0-100) */
    private int circuitBreakerThreshold = 50;

    /** JSON retry policy: {maxRetries, backoffMs, backoffMultiplier} */
    @Column(columnDefinition = "TEXT")
    private String retryPolicyJson;

    /** SQL query for SQL connectors */
    @Column(columnDefinition = "TEXT")
    private String sqlQuery;

    /** JNDI data source name for SQL connectors */
    private String dataSourceName;

    /** Kafka topic for Kafka connectors */
    private String kafkaTopic;

    /** Kafka bootstrap servers */
    private String kafkaBootstrapServers;

    private Instant createdAt;
    private Instant updatedAt;
    private String createdBy;

    @PrePersist
    protected void onCreate() {
        createdAt = Instant.now();
        updatedAt = Instant.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = Instant.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getConnectorType() { return connectorType; }
    public void setConnectorType(String connectorType) { this.connectorType = connectorType; }
    public String getBaseUrl() { return baseUrl; }
    public void setBaseUrl(String baseUrl) { this.baseUrl = baseUrl; }
    public String getHttpMethod() { return httpMethod; }
    public void setHttpMethod(String httpMethod) { this.httpMethod = httpMethod; }
    public String getRequestPath() { return requestPath; }
    public void setRequestPath(String requestPath) { this.requestPath = requestPath; }
    public String getHeadersJson() { return headersJson; }
    public void setHeadersJson(String headersJson) { this.headersJson = headersJson; }
    public String getRequestBodyTemplateJson() { return requestBodyTemplateJson; }
    public void setRequestBodyTemplateJson(String requestBodyTemplateJson) { this.requestBodyTemplateJson = requestBodyTemplateJson; }
    public String getResponseMappingJson() { return responseMappingJson; }
    public void setResponseMappingJson(String responseMappingJson) { this.responseMappingJson = responseMappingJson; }
    public String getAuthType() { return authType; }
    public void setAuthType(String authType) { this.authType = authType; }
    public String getAuthConfigJson() { return authConfigJson; }
    public void setAuthConfigJson(String authConfigJson) { this.authConfigJson = authConfigJson; }
    public int getConnectionTimeoutMs() { return connectionTimeoutMs; }
    public void setConnectionTimeoutMs(int connectionTimeoutMs) { this.connectionTimeoutMs = connectionTimeoutMs; }
    public int getReadTimeoutMs() { return readTimeoutMs; }
    public void setReadTimeoutMs(int readTimeoutMs) { this.readTimeoutMs = readTimeoutMs; }
    public boolean isCircuitBreakerEnabled() { return circuitBreakerEnabled; }
    public void setCircuitBreakerEnabled(boolean circuitBreakerEnabled) { this.circuitBreakerEnabled = circuitBreakerEnabled; }
    public int getCircuitBreakerThreshold() { return circuitBreakerThreshold; }
    public void setCircuitBreakerThreshold(int circuitBreakerThreshold) { this.circuitBreakerThreshold = circuitBreakerThreshold; }
    public String getRetryPolicyJson() { return retryPolicyJson; }
    public void setRetryPolicyJson(String retryPolicyJson) { this.retryPolicyJson = retryPolicyJson; }
    public String getSqlQuery() { return sqlQuery; }
    public void setSqlQuery(String sqlQuery) { this.sqlQuery = sqlQuery; }
    public String getDataSourceName() { return dataSourceName; }
    public void setDataSourceName(String dataSourceName) { this.dataSourceName = dataSourceName; }
    public String getKafkaTopic() { return kafkaTopic; }
    public void setKafkaTopic(String kafkaTopic) { this.kafkaTopic = kafkaTopic; }
    public String getKafkaBootstrapServers() { return kafkaBootstrapServers; }
    public void setKafkaBootstrapServers(String kafkaBootstrapServers) { this.kafkaBootstrapServers = kafkaBootstrapServers; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public String getCreatedBy() { return createdBy; }
    public void setCreatedBy(String createdBy) { this.createdBy = createdBy; }
}