package vn.com.fecredit.bpm.workflow.domain;

import java.time.Instant;

/**
 * Domain events published during flow lifecycle transitions.
 * Consumed by other modules (Case, SLA, Notification) via Spring ApplicationEventPublisher.
 */
public sealed interface FlowEvent {

    String caseId();
    Instant occurredAt();

    record FlowStarted(String caseId, String flowName, String flowInstanceId, Instant occurredAt)
            implements FlowEvent {}

    record FlowCompleted(String caseId, String flowName, String flowInstanceId,
                         String endStatus, Instant occurredAt)
            implements FlowEvent {}

    record ShapeEntered(String caseId, String flowName, String flowInstanceId,
                        String shapeId, String shapeType, Instant occurredAt)
            implements FlowEvent {}
}
