package vn.com.fecredit.bpm.integration.controller;

import vn.com.fecredit.bpm.integration.service.ConnectionTestResult;
import vn.com.fecredit.bpm.integration.service.ConnectorResponse;
import vn.com.fecredit.bpm.integration.service.ConnectorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * REST API for executing connectors and testing connections.
 * Delegates to {@link ConnectorService} for business logic.
 */
@RestController
@RequestMapping("/api/v1/connectors")
@CrossOrigin(origins = "*")
public class ConnectorController {

    private final ConnectorService connectorService;

    public ConnectorController(ConnectorService connectorService) {
        this.connectorService = connectorService;
    }

    /**
     * Execute a connector by name.
     *
     * @param name        connector rule name
     * @param requestBody contains className and requestData
     * @return ConnectorResponse with status, data, headers, timing
     */
    @PostMapping("/{name}/execute")
    public ResponseEntity<ConnectorResponse> executeConnector(
            @PathVariable String name,
            @RequestBody ExecuteRequest requestBody) {
        ConnectorResponse response = connectorService.execute(
                name,
                requestBody.className(),
                requestBody.requestData() != null ? requestBody.requestData() : Map.of()
        );
        return ResponseEntity.ok(response);
    }

    /**
     * Test a connector's connection without executing business logic.
     *
     * @param name connector rule name
     * @return ConnectionTestResult with success flag, message, latency
     */
    @PostMapping("/{name}/test")
    public ResponseEntity<ConnectionTestResult> testConnector(@PathVariable String name) {
        ConnectionTestResult result = connectorService.testConnection(name);
        return ResponseEntity.ok(result);
    }

    /**
     * Request body for connector execution.
     */
    public record ExecuteRequest(
            String className,
            Map<String, Object> requestData
    ) {}
}
