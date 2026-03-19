package com.antigravity.pega.controller;

import com.antigravity.pega.domain.AIAgentEntity;
import com.antigravity.pega.domain.AgentExecutionEntity;
import com.antigravity.pega.domain.AgentTraceEntity;
import com.antigravity.pega.service.AgenticFabric;
import com.antigravity.pega.service.AgentTracer;
import com.antigravity.pega.service.ToolRegistry;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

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
            @RequestParam String caseId,
            @RequestBody Map<String, Object> input) {
        return ResponseEntity.ok(agenticFabric.executeAgent(id, caseId, input));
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
