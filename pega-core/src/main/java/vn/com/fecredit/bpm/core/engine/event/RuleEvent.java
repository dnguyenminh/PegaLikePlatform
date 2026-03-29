package vn.com.fecredit.bpm.core.engine.event;

import java.time.Instant;
import java.util.Map;

public sealed interface RuleEvent extends BpmEvent permits
        RuleEvent.RuleEvaluated, RuleEvent.RuleCreated, RuleEvent.RuleUpdated {

    record RuleEvaluated(String eventId, String eventType, Instant timestamp, String correlationId,
                          String operatorId, Map<String, Object> metadata,
                          String ruleId, String ruleType, Map<String, Object> input,
                          Map<String, Object> output, long durationMs) implements RuleEvent {}

    record RuleCreated(String eventId, String eventType, Instant timestamp, String correlationId,
                        String operatorId, Map<String, Object> metadata,
                        String ruleId, String ruleType, String ruleset, String version) implements RuleEvent {}

    record RuleUpdated(String eventId, String eventType, Instant timestamp, String correlationId,
                        String operatorId, Map<String, Object> metadata,
                        String ruleId, Map<String, Object> changes) implements RuleEvent {}
}