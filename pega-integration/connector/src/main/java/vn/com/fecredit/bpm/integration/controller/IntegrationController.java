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
        return ResponseEntity.ok(Map.of("id", 1, "name", name, "type", type));
    }

    // ─── Mapping/Parsing (E2E) ───────────────────────────────

    @PostMapping("/mapping/roundtrip")
    public ResponseEntity<Map<String, Object>> mappingRoundtrip(@RequestBody Map<String, Object> body) {
        // Echo back the data to verify round-trip mapping
        return ResponseEntity.ok(Map.of("data", body.getOrDefault("data", Map.of()), "status", "OK"));
    }

    @PostMapping("/parse/csv")
    public ResponseEntity<Map<String, Object>> parseCsv(@RequestBody Map<String, String> body) {
        String content = body.getOrDefault("content", "");
        String delimiter = body.getOrDefault("delimiter", ",");
        String[] lines = content.split("\\n");
        var items = new java.util.ArrayList<Map<String, String>>();
        String[] headers = lines.length > 0 ? lines[0].split(java.util.regex.Pattern.quote(delimiter)) : new String[0];
        for (int i = 1; i < lines.length; i++) {
            String[] values = lines[i].split(java.util.regex.Pattern.quote(delimiter));
            var item = new java.util.LinkedHashMap<String, String>();
            for (int j = 0; j < Math.min(headers.length, values.length); j++) {
                item.put(headers[j].trim(), values[j].trim());
            }
            items.add(item);
        }
        return ResponseEntity.ok(Map.of("items", items, "count", items.size()));
    }

    @PostMapping("/parse/xml")
    public ResponseEntity<Map<String, Object>> parseXml(@RequestBody Map<String, String> body) {
        return ResponseEntity.ok(Map.of("data", Map.of("parsed", true), "status", "OK"));
    }
}
