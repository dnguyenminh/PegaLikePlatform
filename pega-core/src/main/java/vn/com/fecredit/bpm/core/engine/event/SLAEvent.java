package vn.com.fecredit.bpm.core.engine.event;

import java.time.Instant;
import java.util.Map;

public sealed interface SLAEvent extends BpmEvent permits
        SLAEvent.SLATimerStarted, SLAEvent.SLAGoalReached,
        SLAEvent.SLADeadlineReached, SLAEvent.SLAPassedDeadline, SLAEvent.SLATimerStopped {

    record SLATimerStarted(String eventId, String eventType, Instant timestamp, String correlationId,
                            String operatorId, Map<String, Object> metadata,
                            String caseId, String slaId, Instant goalTime, Instant deadlineTime) implements SLAEvent {}

    record SLAGoalReached(String eventId, String eventType, Instant timestamp, String correlationId,
                           String operatorId, Map<String, Object> metadata,
                           String caseId, String slaId) implements SLAEvent {}

    record SLADeadlineReached(String eventId, String eventType, Instant timestamp, String correlationId,
                               String operatorId, Map<String, Object> metadata,
                               String caseId, String slaId) implements SLAEvent {}

    record SLAPassedDeadline(String eventId, String eventType, Instant timestamp, String correlationId,
                              String operatorId, Map<String, Object> metadata,
                              String caseId, String slaId) implements SLAEvent {}

    record SLATimerStopped(String eventId, String eventType, Instant timestamp, String correlationId,
                            String operatorId, Map<String, Object> metadata,
                            String caseId, String slaId, String reason) implements SLAEvent {}
}