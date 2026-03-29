package vn.com.fecredit.bpm.core.engine.event;

import java.time.Instant;
import java.util.Map;

public sealed interface WorkflowEvent extends BpmEvent permits
        WorkflowEvent.FlowStarted, WorkflowEvent.FlowShapeEntered,
        WorkflowEvent.FlowShapeExited, WorkflowEvent.FlowCompleted,
        WorkflowEvent.FlowErrored, WorkflowEvent.FlowAssignmentCreated,
        WorkflowEvent.FlowAssignmentCompleted, WorkflowEvent.FlowWaitResumed,
        WorkflowEvent.FlowSuspended, WorkflowEvent.FlowResumed, WorkflowEvent.FlowTicketFired {

    String flowInstanceId();

    record FlowStarted(String eventId, String eventType, Instant timestamp, String correlationId,
                        String operatorId, Map<String, Object> metadata,
                        String flowInstanceId, String flowDefId, String caseId) implements WorkflowEvent {}

    record FlowShapeEntered(String eventId, String eventType, Instant timestamp, String correlationId,
                             String operatorId, Map<String, Object> metadata,
                             String flowInstanceId, String shapeId, String shapeName, String shapeType) implements WorkflowEvent {}

    record FlowShapeExited(String eventId, String eventType, Instant timestamp, String correlationId,
                            String operatorId, Map<String, Object> metadata,
                            String flowInstanceId, String shapeId, String outcome) implements WorkflowEvent {}

    record FlowCompleted(String eventId, String eventType, Instant timestamp, String correlationId,
                          String operatorId, Map<String, Object> metadata,
                          String flowInstanceId, long durationMs) implements WorkflowEvent {}

    record FlowErrored(String eventId, String eventType, Instant timestamp, String correlationId,
                        String operatorId, Map<String, Object> metadata,
                        String flowInstanceId, String shapeId, String error) implements WorkflowEvent {}

    record FlowAssignmentCreated(String eventId, String eventType, Instant timestamp, String correlationId,
                                  String operatorId, Map<String, Object> metadata,
                                  String flowInstanceId, String assignmentId, String assignee) implements WorkflowEvent {}

    record FlowAssignmentCompleted(String eventId, String eventType, Instant timestamp, String correlationId,
                                    String operatorId, Map<String, Object> metadata,
                                    String flowInstanceId, String assignmentId, String outcome) implements WorkflowEvent {}

    record FlowWaitResumed(String eventId, String eventType, Instant timestamp, String correlationId,
                            String operatorId, Map<String, Object> metadata,
                            String flowInstanceId, String shapeId, String waitType) implements WorkflowEvent {}

    record FlowSuspended(String eventId, String eventType, Instant timestamp, String correlationId,
                          String operatorId, Map<String, Object> metadata,
                          String flowInstanceId, String reason) implements WorkflowEvent {}

    record FlowResumed(String eventId, String eventType, Instant timestamp, String correlationId,
                        String operatorId, Map<String, Object> metadata,
                        String flowInstanceId, String resumedBy) implements WorkflowEvent {}

    record FlowTicketFired(String eventId, String eventType, Instant timestamp, String correlationId,
                            String operatorId, Map<String, Object> metadata,
                            String flowInstanceId, String ticketName, String targetShapeId) implements WorkflowEvent {}
}