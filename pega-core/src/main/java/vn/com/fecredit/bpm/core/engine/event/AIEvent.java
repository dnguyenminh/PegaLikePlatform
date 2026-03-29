package vn.com.fecredit.bpm.core.engine.event;

import java.time.Instant;
import java.util.Map;

public sealed interface AIEvent extends BpmEvent permits
        AIEvent.AgentInvoked, AIEvent.AgentActionExecuted,
        AIEvent.AgentEscalated, AIEvent.AgentCompleted, AIEvent.PredictionMade {

    record AgentInvoked(String eventId, String eventType, Instant timestamp, String correlationId,
                         String operatorId, Map<String, Object> metadata,
                         String agentId, String caseId, String task) implements AIEvent {}

    record AgentActionExecuted(String eventId, String eventType, Instant timestamp, String correlationId,
                                String operatorId, Map<String, Object> metadata,
                                String agentId, String toolId, Map<String, Object> input,
                                Map<String, Object> output, double confidence) implements AIEvent {}

    record AgentEscalated(String eventId, String eventType, Instant timestamp, String correlationId,
                           String operatorId, Map<String, Object> metadata,
                           String agentId, String caseId, String reason) implements AIEvent {}

    record AgentCompleted(String eventId, String eventType, Instant timestamp, String correlationId,
                           String operatorId, Map<String, Object> metadata,
                           String agentId, String caseId, String result, int tokensUsed) implements AIEvent {}

    record PredictionMade(String eventId, String eventType, Instant timestamp, String correlationId,
                           String operatorId, Map<String, Object> metadata,
                           String modelId, Map<String, Object> input, Map<String, Object> output,
                           double confidence) implements AIEvent {}
}