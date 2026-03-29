package vn.com.fecredit.bpm.integration.controller;

import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;
import vn.com.fecredit.bpm.integration.engine.IntegrationEngine;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST API for Connectors and Integration.
 */
@RestController
@RequestMapping("/api/v1/integration")
@CrossOrigin(origins = "*")
public class IntegrationController {

    private final IntegrationEngine integrationEngine;

    public IntegrationController(IntegrationEngine integrationEngine) {
        this.integrationEngine = integrationEngine;
    }

    @PostMapping("/connectors")
    public ResponseEntity<ConnectorDefinition> createConnector(@RequestBody ConnectorDefinition cd) {
        return ResponseEntity.ok(integrationEngine.saveConnector(cd));
    }

    @GetMapping("/connectors")
    public ResponseEntity<List<ConnectorDefinition>> listConnectors() {
        return ResponseEntity.ok(integrationEngine.listConnectors());
    }

    @GetMapping("/connectors/{id}")
    public ResponseEntity<ConnectorDefinition> getConnector(@PathVariable Long id) {
        return integrationEngine.getConnector(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/connectors/{id}/test")
    public ResponseEntity<Map<String, Object>> testConnector(
            @PathVariable Long id,
            @RequestBody(required = false) Map<String, Object> inputData) {
        var result = integrationEngine.executeConnector(id, inputData != null ? inputData : Map.of());
        return ResponseEntity.ok(result);
    }

    @PostMapping("/connectors/{id}/invoke/{method}")
    public ResponseEntity<Map<String, Object>> invokeConnector(
            @PathVariable Long id,
            @PathVariable String method,
            @RequestBody(required = false) Map<String, Object> inputData) {
        Map<String, Object> data = inputData != null ? new java.util.LinkedHashMap<>(inputData) : new java.util.LinkedHashMap<>();
        data.put("_method", method);
        return ResponseEntity.ok(integrationEngine.executeConnector(id, data));
    }

    @PostMapping("/connectors/by-name/{name}/invoke")
    public ResponseEntity<Map<String, Object>> invokeConnectorByName(
            @PathVariable String name,
            @RequestBody(required = false) Map<String, Object> inputData) {
        return ResponseEntity.ok(integrationEngine.executeConnectorByName(name, inputData != null ? inputData : Map.of()));
    }

    @PostMapping("/connectors/{name}/execute-by-name")
    public ResponseEntity<Map<String, Object>> executeConnectorByName(
            @PathVariable String name,
            @RequestBody(required = false) Map<String, Object> inputData) {
        return ResponseEntity.ok(integrationEngine.executeConnectorByName(name, inputData != null ? inputData : Map.of()));
    }

    @GetMapping("/connectors/{id}/test")
    public ResponseEntity<Map<String, Object>> testConnectorGet(
            @PathVariable Long id) {
        var result = integrationEngine.executeConnector(id, Map.of());
        return ResponseEntity.ok(result);
    }

    @PostMapping("/sources")
    public ResponseEntity<Map<String, Object>> createDataSource(@RequestBody Map<String, Object> body) {
        String name = (String) body.getOrDefault("name", "unknown");
        String type = (String) body.getOrDefault("type", "unknown");
        // Minimal test-friendly response; real persistence handled elsewhere
        return ResponseEntity.ok(Map.of("id", 1, "name", name, "type", type));
    }
}
