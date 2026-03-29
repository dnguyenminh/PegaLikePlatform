package vn.com.fecredit.bpm.agentic.service;

import vn.com.fecredit.bpm.agentic.domain.*;
import vn.com.fecredit.bpm.agentic.repository.AIAgentRepository;
import vn.com.fecredit.bpm.agentic.repository.AgentExecutionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.Instant;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AgenticFabric {

    private final AIAgentRepository agentRepository;
    private final AgentExecutionRepository executionRepository;
    private final ToolRegistry toolRegistry;
    private final AgentTracer agentTracer;
    private final GenConnectService genConnectService;
    private final ObjectMapper objectMapper;

    public AIAgentEntity registerAgent(AIAgentEntity agent) {
        log.info("Registering AI Agent: {} [role={}]", agent.getName(), agent.getRole());
        return agentRepository.save(agent);
    }

    @Transactional
    public AgentExecutionEntity executeAgent(Long agentId, String caseId, Map<String, Object> input) {
        AIAgentEntity agent = agentRepository.findById(agentId)
                .orElseThrow(() -> new RuntimeException("Agent not found: " + agentId));

        log.info("Starting execution for agent: {} on case: {}", agent.getName(), caseId);

        AgentExecutionEntity execution = AgentExecutionEntity.builder()
                .agent(agent)
                .caseId(caseId)
                .status("RUNNING")
                .startTime(Instant.now())
                .build();
        execution = executionRepository.save(execution);

        // Core Reasoning Loop (Real implementation calling GenConnectService)
        String systemPrompt = (agent.getSystemPrompt() != null && !agent.getSystemPrompt().isEmpty())
                ? agent.getSystemPrompt()
                : "You are an AI Agent with role: " + agent.getRole() + ". Your purpose: " + agent.getPurpose();
        String userPrompt = "Process case " + caseId + " with input: " + input.toString() + ". Provide reasoning, action, and confidence in JSON format.";
        
        String completion = genConnectService.generateCompletion("GOOGLE_VERTEX", "Gemini-Pro", systemPrompt, userPrompt);
        
        String reasoning;
        String action;
        double confidence;
        
        try {
            Map<String, Object> response = objectMapper.readValue(completion, Map.class);
            reasoning = (String) response.getOrDefault("reasoning", "Autonomous decision based on input.");
            action = (String) response.getOrDefault("action", "UNKNOWN");
            confidence = ((Number) response.getOrDefault("confidence", 0.5)).doubleValue();
        } catch (Exception e) {
            log.warn("Failed to parse AI completion: {}. Using fallbacks.", e.getMessage());
            reasoning = "Fallback reasoning due to parsing error.";
            action = "MANUAL_REVIEW";
            confidence = 0.1;
        }

        AgentTraceEntity trace = AgentTraceEntity.builder()
                .execution(execution)
                .agent(agent)
                .action(action)
                .reasoning(reasoning)
                .confidence(confidence)
                .inputData(input.toString())
                .timestamp(Instant.now())
                .build();

        if (confidence < agent.getConfidenceThreshold() || agent.getRequireHumanApproval()) {
            log.info("Agent {} requires human approval for action {}", agent.getName(), action);
            execution.setStatus("PAUSED_FOR_APPROVAL");
            trace.setHumanApproved(null); // Waiting
        } else {
            // Autonomous execution
            // In a real system, we would map action -> toolId. 
            // For now, we execute Tool 1 as a placeholder if any action is decided.
            String result = toolRegistry.executeTool(1L, caseId); 
            trace.setOutputData(result);
            trace.setHumanApproved(true);
            execution.setStatus("COMPLETED");
        }

        agentTracer.recordTrace(trace);
        execution.setEndTime(Instant.now());
        return executionRepository.save(execution);
    }

    @Transactional
    public void approveAction(Long traceId, String operatorId) {
        // Implementation for HITL
        log.info("Action in trace {} approved by operator {}", traceId, operatorId);
        // Update trace and resume execution..
    }
}
