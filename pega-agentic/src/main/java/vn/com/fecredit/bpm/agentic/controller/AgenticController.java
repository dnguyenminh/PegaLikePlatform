package vn.com.fecredit.bpm.agentic.controller;

import vn.com.fecredit.bpm.agentic.domain.AIAgentEntity;
import vn.com.fecredit.bpm.agentic.domain.AgentExecutionEntity;
import vn.com.fecredit.bpm.agentic.domain.AgentTraceEntity;
import vn.com.fecredit.bpm.agentic.dto.AgentExecutionRequest;
import vn.com.fecredit.bpm.agentic.service.AgenticFabric;
import vn.com.fecredit.bpm.agentic.service.AgentTracer;
import vn.com.fecredit.bpm.agentic.service.ToolRegistry;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/agentic")
@RequiredArgsConstructor
public class AgenticController {

    private final AgenticFabric agenticFabric;
    private final AgentTracer agentTracer;
    private final ToolRegistry toolRegistry;

    @PostMapping("/agents")
    public ResponseEntity<AIAgentEntity> createAgent(@RequestBody AIAgentEntity agent) {
        return ResponseEntity.ok(agenticFabric.registerAgent(agent));
    }

    @PostMapping("/agents/{id}/execute")
    public ResponseEntity<AgentExecutionEntity> executeAgent(
            @PathVariable Long id,
            @RequestBody AgentExecutionRequest request) {
        return ResponseEntity.ok(agenticFabric.executeAgent(id, request.caseId(), request.input()));
    }

    @GetMapping("/executions/{id}/traces")
    public ResponseEntity<List<AgentTraceEntity>> getTraces(@PathVariable Long id) {
        return ResponseEntity.ok(agentTracer.getExecutionTraces(id));
    }

    @GetMapping("/tools")
    public ResponseEntity<?> listTools() {
        return ResponseEntity.ok(toolRegistry.listTools());
    }

    @PostMapping("/approve/{traceId}")
    public ResponseEntity<Void> approve(@PathVariable Long traceId, @RequestParam String operatorId) {
        agenticFabric.approveAction(traceId, operatorId);
        return ResponseEntity.ok().build();
    }
}
