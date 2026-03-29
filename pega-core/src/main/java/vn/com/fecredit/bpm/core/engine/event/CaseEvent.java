package vn.com.fecredit.bpm.core.engine.event;

import java.time.Instant;
import java.util.Map;

/**
 * Sealed interface for all Case-related events.
 */
public sealed interface CaseEvent extends BpmEvent permits
        CaseEvent.CaseCreated, CaseEvent.CaseUpdated, CaseEvent.CaseAdvanced, CaseEvent.CaseStageEntered,
        CaseEvent.CaseStageExited, CaseEvent.CaseAssigned, CaseEvent.CaseEscalated,
        CaseEvent.CaseResolved, CaseEvent.CaseWithdrawn, CaseEvent.CaseReopened,
        CaseEvent.CaseChildCreated, CaseEvent.CaseAttachmentAdded {

    String caseId();

    record CaseAdvanced(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, String fromStatus, String toStatus,
            String fromStage, String toStage, String fromStep, String toStep
    ) implements CaseEvent {}

    record CaseCreated(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, String caseTypeId, Map<String, Object> initialData
    ) implements CaseEvent {
        public CaseCreated(String caseId, String caseTypeId, Map<String, Object> initialData, String operatorId) {
            this(BpmEvent.generateEventId(), "case.created", Instant.now(), caseId, operatorId, Map.of(), caseId, caseTypeId, initialData);
        }
    }

    record CaseUpdated(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, Map<String, Object> changedProperties
    ) implements CaseEvent {}

    record CaseStageEntered(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, String stageName, String previousStage
    ) implements CaseEvent {}

    record CaseStageExited(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, String stageName, String nextStage
    ) implements CaseEvent {}

    record CaseAssigned(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, String assigneeId, String queueId, String routingType
    ) implements CaseEvent {}

    record CaseEscalated(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, String escalatedTo, String reason, int newUrgency
    ) implements CaseEvent {}

    record CaseResolved(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, String resolution, String resolvedBy
    ) implements CaseEvent {}

    record CaseWithdrawn(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, String withdrawnBy, String reason
    ) implements CaseEvent {}

    record CaseReopened(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, String reopenedBy, String reason
    ) implements CaseEvent {}

    record CaseChildCreated(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, String parentCaseId, String childCaseId, String childType
    ) implements CaseEvent {}

    record CaseAttachmentAdded(
            String eventId, String eventType, Instant timestamp,
            String correlationId, String operatorId, Map<String, Object> metadata,
            String caseId, String fileName, String fileType
    ) implements CaseEvent {}
}