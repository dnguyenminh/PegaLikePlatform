package vn.com.fecredit.bpm.case_.domain;

import java.time.Instant;

/**
 * Domain events published during case lifecycle transitions.
 * Consumed by other modules (SLA, Notification, etc.) via Spring ApplicationEventPublisher.
 */
public sealed interface CaseEvent {

    String caseId();
    Instant occurredAt();

    record CaseCreated(String caseId, String caseType, String createdBy, Instant occurredAt)
            implements CaseEvent {}

    record StageEntered(String caseId, String stage, String previousStage, Instant occurredAt)
            implements CaseEvent {}

    record CaseAssigned(String caseId, String assignedTo, String workQueue, Instant occurredAt)
            implements CaseEvent {}

    record CaseResolved(String caseId, String resolution, Instant occurredAt)
            implements CaseEvent {}
}
