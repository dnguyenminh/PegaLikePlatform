package vn.com.fecredit.bpm.agentic.dto;

import java.util.Map;

/**
 * Request to execute an AI Agent.
 * Java 21 Record for immutability and type safety.
 */
public record AgentExecutionRequest(
    String caseId,
    Map<String, Object> input,
    String executionContext,
    boolean useFastPath
) {
    public AgentExecutionRequest {
        if (input == null) input = Map.of();
    }
}
