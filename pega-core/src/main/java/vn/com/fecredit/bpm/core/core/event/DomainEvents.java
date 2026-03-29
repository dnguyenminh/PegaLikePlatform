package vn.com.fecredit.bpm.core.core.event;

import java.time.Instant;

/**
 * All domain event records for the BPM platform.
 * Events are immutable Java Records — no setters, no inheritance.
 * Published via EventBus and consumed by @EventListener handlers in each module.
 */
public final class DomainEvents {

    private DomainEvents() {}

    // ─── Case lifecycle ───────────────────────────────────────────────────────

    public record CaseCreatedEvent(String caseId, String caseTypeId, String operatorId, Instant timestamp) {}
    public record CaseAdvancedEvent(String caseId, String fromStage, String toStage, String operatorId, Instant timestamp) {}
    public record CaseResolvedEvent(String caseId, String resolution, String operatorId, Instant timestamp) {}
    public record CaseWithdrawnEvent(String caseId, String reason, String operatorId, Instant timestamp) {}
    public record CaseAssignedEvent(String caseId, String assignedTo, String workQueue, Instant timestamp) {}
    public record CaseStageEnteredEvent(String caseId, String stageName, Instant timestamp) {}
    public record CaseStageExitedEvent(String caseId, String stageName, Instant timestamp) {}

    // ─── Flow ─────────────────────────────────────────────────────────────────

    public record FlowStartedEvent(String flowInstanceId, String flowDefinitionId, String caseId, Instant timestamp) {}
    public record FlowAdvancedEvent(String flowInstanceId, String fromShape, String toShape, Instant timestamp) {}
    public record FlowCompletedEvent(String flowInstanceId, String caseId, Instant timestamp) {}
    public record FlowSuspendedEvent(String flowInstanceId, String reason, Instant timestamp) {}
    public record FlowResumedEvent(String flowInstanceId, Instant timestamp) {}
    public record FlowErrorEvent(String flowInstanceId, String errorMessage, Instant timestamp) {}
    public record FlowTicketFiredEvent(String flowInstanceId, String ticketName, Instant timestamp) {}

    // ─── SLA ──────────────────────────────────────────────────────────────────

    public record SlaGoalReachedEvent(String caseId, String slaDefinitionId, Instant timestamp) {}
    public record SlaDeadlineReachedEvent(String caseId, String slaDefinitionId, Instant timestamp) {}
    public record SlaBreachedEvent(String caseId, String slaDefinitionId, long breachMinutes, Instant timestamp) {}
    public record SlaMetEvent(String caseId, String slaDefinitionId, Instant timestamp) {}

    // ─── Rule ─────────────────────────────────────────────────────────────────

    public record RuleUpdatedEvent(String ruleType, String ruleId, String className, Instant timestamp) {}
    public record RuleCreatedEvent(String ruleType, String ruleId, String className, Instant timestamp) {}
    public record RuleEvaluatedEvent(String ruleType, String ruleId, Object input, Object result, Instant timestamp) {}

    // ─── Assignment ───────────────────────────────────────────────────────────

    public record AssignmentCreatedEvent(String assignmentId, String caseId, String assignedTo, String workQueue, Instant timestamp) {}
    public record AssignmentCompletedEvent(String assignmentId, String caseId, String operatorId, Instant timestamp) {}
    public record AssignmentTransferredEvent(String assignmentId, String fromOperator, String toOperator, String reason, Instant timestamp) {}
    public record AssignmentEscalatedEvent(String assignmentId, String escalatedTo, String reason, Instant timestamp) {}

    // ─── Security ─────────────────────────────────────────────────────────────

    public record AuthLoginSuccessEvent(String operatorId, String ipAddress, Instant timestamp) {}
    public record AuthLoginFailedEvent(String username, String ipAddress, String reason, Instant timestamp) {}
    public record AuthLogoutEvent(String operatorId, Instant timestamp) {}
    public record SecurityAccessDeniedEvent(String operatorId, String resource, String action, Instant timestamp) {}
    public record OperatorDeactivatedEvent(String operatorId, Instant timestamp) {}

    // ─── Connector ────────────────────────────────────────────────────────────

    public record ConnectorInvokedEvent(String connectorId, String method, long latencyMs, boolean success, Instant timestamp) {}
    public record ConnectorCircuitOpenEvent(String connectorId, Instant timestamp) {}
    public record ConnectorCircuitClosedEvent(String connectorId, Instant timestamp) {}
    public record ConnectorFailedEvent(String connectorId, String method, String errorMessage, Instant timestamp) {}

    // ─── Notification ─────────────────────────────────────────────────────────

    public record NotificationSentEvent(String notificationId, String channel, String recipientId, Instant timestamp) {}
    public record NotificationFailedEvent(String notificationId, String channel, String errorMessage, int retryCount, Instant timestamp) {}
    public record NotificationReadEvent(String notificationId, String operatorId, Instant timestamp) {}

    // ─── Tenant ───────────────────────────────────────────────────────────────

    public record TenantCreatedEvent(String tenantId, String tenantName, Instant timestamp) {}
    public record TenantOnboardedEvent(String tenantId, String schemaName, Instant timestamp) {}

    // ─── Data ─────────────────────────────────────────────────────────────────

    public record DataPageLoadedEvent(String pageName, String scope, Instant timestamp) {}
    public record DataPageRefreshedEvent(String pageName, Instant timestamp) {}
    public record ClassCreatedEvent(String className, String classType, Instant timestamp) {}

    // ─── Ruleset / Deployment ─────────────────────────────────────────────────

    public record RulesetLockedEvent(String rulesetName, String version, String lockedBy, Instant timestamp) {}
    public record RulesetPromotedEvent(String rulesetName, String version, Instant timestamp) {}
    public record DeploymentStartedEvent(String deploymentId, String environment, Instant timestamp) {}
    public record DeploymentCompletedEvent(String deploymentId, String environment, boolean success, Instant timestamp) {}

    // ─── AI / Agentic ─────────────────────────────────────────────────────────

    public record AgentActionStartedEvent(String agentId, String actionType, String caseId, Instant timestamp) {}
    public record AgentActionCompletedEvent(String agentId, String actionType, String caseId, boolean success, Instant timestamp) {}
    public record AgentEscalatedEvent(String agentId, String operatorId, String reason, Instant timestamp) {}
    public record PredictionMadeEvent(String modelId, String caseId, String prediction, double confidence, Instant timestamp) {}

    // ─── UI ───────────────────────────────────────────────────────────────────

    public record UiFieldChangedEvent(String caseId, String propertyRef, Object oldValue, Object newValue, Instant timestamp) {}
    public record UiFormSubmittedEvent(String caseId, String sectionName, String operatorId, Instant timestamp) {}
}
