package vn.com.fecredit.bpm.integration.engine;

import vn.com.fecredit.bpm.integration.domain.integration.AuthConfig;
import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;
import vn.com.fecredit.bpm.integration.engine.connector.*;
import vn.com.fecredit.bpm.core.engine.event.BpmEventBus;
import vn.com.fecredit.bpm.core.engine.event.DataEvent;
import vn.com.fecredit.bpm.integration.repository.ConnectorRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.*;

@Service
@Transactional
public class IntegrationEngine {

    private static final Logger log = LoggerFactory.getLogger(IntegrationEngine.class);

    private final ConnectorRepository connectorRepo;
    private final BpmEventBus eventBus;
    private final ObjectMapper objectMapper;
    private final ConnectorExecutor connectorExecutor;
    private final RestConnector restConnector;
    private final SoapConnector soapConnector;
    private final SqlConnector sqlConnector;
    private final KafkaConnector kafkaConnector;
    private final FileConnector fileConnector;
    private final EmailConnector emailConnector;
    private final DataMapper dataMapper;

    public IntegrationEngine(
            ConnectorRepository connectorRepo,
            BpmEventBus eventBus,
            ObjectMapper objectMapper,
            ConnectorExecutor connectorExecutor,
            RestConnector restConnector,
            SoapConnector soapConnector,
            SqlConnector sqlConnector,
            KafkaConnector kafkaConnector,
            FileConnector fileConnector,
            EmailConnector emailConnector,
            DataMapper dataMapper) {
        this.connectorRepo = connectorRepo;
        this.eventBus = eventBus;
        this.objectMapper = objectMapper;
        this.connectorExecutor = connectorExecutor;
        this.restConnector = restConnector;
        this.soapConnector = soapConnector;
        this.sqlConnector = sqlConnector;
        this.kafkaConnector = kafkaConnector;
        this.fileConnector = fileConnector;
        this.emailConnector = emailConnector;
        this.dataMapper = dataMapper;
    }

    public ConnectorDefinition saveConnector(ConnectorDefinition cd) {
        var saved = connectorRepo.save(cd);
        log.info("Connector saved: {} [type={}]", saved.getName(), saved.getConnectorType());
        return saved;
    }

    public List<ConnectorDefinition> listConnectors() {
        return connectorRepo.findAll();
    }

    public Optional<ConnectorDefinition> getConnector(Long id) {
        return connectorRepo.findById(id);
    }

    public Optional<ConnectorDefinition> getConnectorByName(String name) {
        return connectorRepo.findByName(name);
    }

    public Map<String, Object> executeConnector(Long connectorId, Map<String, Object> inputData) {
        var connectorOptional = connectorRepo.findById(connectorId);
        if (connectorOptional.isEmpty()) {
            return Map.of("success", false, "error", "Connector not found: " + connectorId);
        }
        return executeConnectorInternal(connectorOptional.get(), inputData);
    }

    public Map<String, Object> executeConnectorByName(String name, Map<String, Object> inputData) {
        var connectorOptional = connectorRepo.findByName(name);
        if (connectorOptional.isEmpty()) {
            return Map.of("success", false, "error", "Connector not found: " + name);
        }
        return executeConnectorInternal(connectorOptional.get(), inputData);
    }

    private Map<String, Object> executeConnectorInternal(ConnectorDefinition connector, Map<String, Object> inputData) {
        long startTime = System.nanoTime();

        // Parse auth config
        AuthConfig authConfig = parseAuthConfig(connector);

        // Map request data
        Map<String, Object> mappedInput = dataMapper.mapRequest(inputData, connector.getRequestBodyTemplateJson());

        Map<String, Object> rawResult;
        try {
            rawResult = connectorExecutor.execute(connector, () ->
                    switch (connector.getConnectorType()) {
                        case "REST" -> restConnector.execute(connector, authConfig, mappedInput);
                        case "SOAP" -> soapConnector.execute(connector,
                                connector.getHttpMethod(), mappedInput);
                        case "SQL" -> sqlConnector.execute(connector, mappedInput);
                        case "Kafka" -> kafkaConnector.publish(connector, mappedInput);
                        case "File" -> fileConnector.execute(connector, mappedInput);
                        case "Email" -> emailConnector.execute(connector, mappedInput);
                        default -> {
                            log.warn("Unsupported connector type: {}", connector.getConnectorType());
                            yield Map.of("error", "Unsupported connector type: " + connector.getConnectorType());
                        }
                    }
            );
        } catch (Exception e) {
            rawResult = Map.of("success", false, "error", e.getMessage());
        }

        // Map response data
        Map<String, Object> result = dataMapper.mapResponse(rawResult, connector.getResponseMappingJson());

        long durationMs = (System.nanoTime() - startTime) / 1_000_000;
        boolean success = Boolean.TRUE.equals(rawResult.get("success"));

        if (success) {
            eventBus.publish(new DataEvent.ConnectorInvoked(
                UUID.randomUUID().toString(), "connector.invoked", Instant.now(), null, null,
                Map.of("connector", connector.getName(), "type", connector.getConnectorType()),
                connector.getName(), connector.getHttpMethod() != null ? connector.getHttpMethod() : "INVOKE",
                200, durationMs
            ));
        } else {
            eventBus.publish(new DataEvent.ConnectorFailed(
                UUID.randomUUID().toString(), "connector.failed", Instant.now(), null, null,
                Map.of("connector", connector.getName()),
                connector.getName(),
                connector.getHttpMethod() != null ? connector.getHttpMethod() : "INVOKE",
                String.valueOf(rawResult.getOrDefault("error", "unknown"))
            ));
        }

        return result;
    }

    private AuthConfig parseAuthConfig(ConnectorDefinition connector) {
        return switch (connector.getAuthType()) {
            case "Basic" -> {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, String> cfg = objectMapper.readValue(connector.getAuthConfigJson(), Map.class);
                    yield new AuthConfig.BasicAuth(cfg.get("username"), cfg.get("password"));
                } catch (Exception e) { yield new AuthConfig.NoAuth(); }
            }
            case "OAuth2" -> {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, String> cfg = objectMapper.readValue(connector.getAuthConfigJson(), Map.class);
                    yield new AuthConfig.OAuth2Auth(cfg.get("tokenUrl"), cfg.get("clientId"),
                            cfg.get("clientSecret"), cfg.get("scope"), cfg.getOrDefault("grantType", "client_credentials"));
                } catch (Exception e) { yield new AuthConfig.NoAuth(); }
            }
            case "APIKey" -> {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, String> cfg = objectMapper.readValue(connector.getAuthConfigJson(), Map.class);
                    yield new AuthConfig.ApiKeyAuth(cfg.getOrDefault("headerName", "X-API-Key"), cfg.get("apiKey"));
                } catch (Exception e) { yield new AuthConfig.NoAuth(); }
            }
            default -> new AuthConfig.NoAuth();
        };
    }
}
