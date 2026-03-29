---
description: Central registry of all event hooks in the BPM platform, defining triggers, payloads, and handler patterns for Pega Infinity 25 clone.
tags: [hooks, events, triggers, listeners]
---

# Event Hooks Registry

This document defines all event hooks in the BPM platform. Every hook follows the pattern:
**Event → Payload → Handler(s) → Side Effect(s)**

## Hook Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    EVENT BUS (Spring Events)             │
│                                                         │
│  Publisher ──► EventBus ──► Async Dispatcher ──► Handlers│
│                    │                                     │
│                    ├── In-Process Handlers               │
│                    ├── Kafka Outbound (external)         │
│                    └── WebSocket Push (frontend)         │
└─────────────────────────────────────────────────────────┘
```

## Implementation Pattern (Java 21)

```java
// Base event record
public sealed interface BpmEvent permits
    CaseEvent, WorkflowEvent, RuleEvent, SecurityEvent,
    DataEvent, AIEvent, SLAEvent, NotificationEvent {
    
    String eventId();
    String eventType();
    Instant timestamp();
    String correlationId();
    String operatorId();
    Map<String, Object> metadata();
}

// Event publisher
@Component
public class BpmEventBus {
    @Autowired
    private ApplicationEventPublisher publisher;
    
    public void publish(BpmEvent event) {
        publisher.publishEvent(event);
    }
}

// Event handler (async with virtual threads)
@Component
public class CaseEventHandler {
    @Async("virtualThreadExecutor")
    @EventListener
    public void onCaseCreated(CaseCreatedEvent event) {
        // Handle event
    }
}
```

---

## 1. Case Management Hooks

| Hook Name | Trigger | Payload | Default Handlers |
|---|---|---|---|
| `case.created` | New case instance created | `{caseId, caseType, operator, data}` | Start primary flow, log audit, send notification |
| `case.opened` | Case moves to Open status | `{caseId, fromStatus}` | Initialize SLA timers |
| `case.updated` | Case data modified | `{caseId, changedProperties, oldValues, newValues}` | Trigger declare expressions, validate constraints |
| `case.stage.entered` | Case enters new stage | `{caseId, stageName, previousStage}` | Execute stage entry actions, update SLA |
| `case.stage.exited` | Case exits a stage | `{caseId, stageName, nextStage}` | Validate exit criteria, log history |
| `case.step.completed` | Step within stage completed | `{caseId, stepName, stageName, outcome}` | Advance to next step or stage |
| `case.assigned` | Case assigned to operator/queue | `{caseId, assigneeId, queueId, routingType}` | Notify assignee, update worklist |
| `case.reassigned` | Case reassigned | `{caseId, fromAssignee, toAssignee, reason}` | Notify both parties |
| `case.escalated` | Case escalated | `{caseId, escalatedTo, escalationReason, urgency}` | Increase urgency, notify manager |
| `case.resolved` | Case completed/resolved | `{caseId, resolution, resolvedBy}` | Stop SLA timers, archive, cleanup |
| `case.withdrawn` | Case withdrawn/cancelled | `{caseId, withdrawnBy, reason}` | Cancel pending tasks, notify |
| `case.reopened` | Resolved case reopened | `{caseId, reopenedBy, reason}` | Restart SLA, create new assignment |
| `case.child.created` | Child/supporting case created | `{parentCaseId, childCaseId, childType}` | Link cases, propagate context |
| `case.child.resolved` | Child case resolved | `{parentCaseId, childCaseId, resolution}` | Check if parent can advance |
| `case.attachment.added` | File attached to case | `{caseId, fileName, fileType, uploadedBy}` | Virus scan, classify document |

```java
// Case Events
public record CaseCreatedEvent(
    String eventId, String eventType, Instant timestamp,
    String correlationId, String operatorId, Map<String, Object> metadata,
    String caseId, String caseTypeId, Map<String, Object> initialData
) implements CaseEvent {}

public record CaseStageEnteredEvent(
    String eventId, String eventType, Instant timestamp,
    String correlationId, String operatorId, Map<String, Object> metadata,
    String caseId, String stageName, String previousStage
) implements CaseEvent {}

public record CaseResolvedEvent(
    String eventId, String eventType, Instant timestamp,
    String correlationId, String operatorId, Map<String, Object> metadata,
    String caseId, String resolution, String resolvedBy, Map<String, Object> finalData
) implements CaseEvent {}
```

---

## 2. Workflow/Flow Hooks

| Hook Name | Trigger | Payload | Default Handlers |
|---|---|---|---|
| `flow.started` | Flow execution begins | `{flowInstanceId, flowDefId, caseId}` | Log start, initialize flow data |
| `flow.shape.entered` | Execution reaches a shape | `{flowInstanceId, shapeId, shapeType}` | Execute pre-conditions |
| `flow.shape.exited` | Execution leaves a shape | `{flowInstanceId, shapeId, outcome}` | Execute post-conditions, log |
| `flow.assignment.created` | Human task created | `{flowInstanceId, assignmentId, assignee}` | Notify user, start task SLA |
| `flow.assignment.completed` | Human task finished | `{flowInstanceId, assignmentId, outcome}` | Advance flow |
| `flow.decision.evaluated` | Decision shape processed | `{flowInstanceId, shapeId, condition, result}` | Log decision path taken |
| `flow.fork.started` | Parallel paths spawned | `{flowInstanceId, forkId, pathCount}` | Create parallel threads |
| `flow.join.completed` | Parallel paths merged | `{flowInstanceId, joinId, pathResults}` | Merge data, continue |
| `flow.subprocess.started` | Sub-flow invoked | `{parentFlowId, childFlowId, parameters}` | Initialize child context |
| `flow.subprocess.completed` | Sub-flow finished | `{parentFlowId, childFlowId, result}` | Resume parent flow |
| `flow.ticket.fired` | Ticket event triggered | `{flowInstanceId, ticketName, sourceEvent}` | Jump to target shape |
| `flow.completed` | Flow execution ends normally | `{flowInstanceId, endShapeId, duration}` | Cleanup, update case |
| `flow.errored` | Flow execution fails | `{flowInstanceId, shapeId, error}` | Log error, notify admin, retry |

```java
public record FlowShapeEnteredEvent(
    String eventId, String eventType, Instant timestamp,
    String correlationId, String operatorId, Map<String, Object> metadata,
    String flowInstanceId, String shapeId, String shapeName, String shapeType
) implements WorkflowEvent {}
```

---

## 3. Business Rules Hooks

| Hook Name | Trigger | Payload | Default Handlers |
|---|---|---|---|
| `rule.evaluated` | Any rule evaluated | `{ruleId, ruleType, input, output, duration}` | Log to tracer |
| `rule.created` | New rule definition saved | `{ruleId, ruleType, ruleset, version}` | Validate structure |
| `rule.updated` | Rule definition modified | `{ruleId, changes, updatedBy}` | Invalidate cache, check dependents |
| `rule.deleted` | Rule removed | `{ruleId, deletedBy}` | Check for references |
| `rule.version.created` | New version of rule | `{ruleId, oldVersion, newVersion}` | Update resolution cache |
| `rule.resolution.failed` | Rule not found during resolution | `{ruleName, context}` | Log warning, use fallback |
| `declare.expression.fired` | Declare expression computed | `{propertyRef, oldValue, newValue}` | Update dependent properties |
| `declare.constraint.violated` | Validation constraint failed | `{propertyRef, constraint, value}` | Add error to form |
| `declare.onchange.triggered` | Property change detected | `{propertyRef, oldValue, newValue, activityName}` | Execute onchange activity |
| `decision.table.evaluated` | Decision table processed | `{tableId, input, matchedRows, output}` | Log for analytics |

---

## 4. Data & Integration Hooks

| Hook Name | Trigger | Payload | Default Handlers |
|---|---|---|---|
| `datapage.loaded` | Data page populated | `{pageName, scope, source, recordCount}` | Cache data, emit metrics |
| `datapage.refreshed` | Data page cache invalidated | `{pageName, trigger}` | Reload dependents |
| `datapage.expired` | Cache TTL exceeded | `{pageName}` | Auto-refresh or clear |
| `connector.request.sent` | Outbound API call made | `{connectorId, method, url, requestBody}` | Log request |
| `connector.response.received` | API response received | `{connectorId, statusCode, responseBody, latency}` | Map response, log |
| `connector.error` | API call failed | `{connectorId, error, statusCode}` | Retry, circuit breaker |
| `connector.circuit.opened` | Circuit breaker tripped | `{connectorId, failureCount}` | Alert, use fallback |
| `connector.circuit.closed` | Circuit breaker recovered | `{connectorId}` | Resume normal calls |
| `property.changed` | Property value modified | `{className, propertyName, oldValue, newValue}` | Declare triggers |
| `class.created` | New class definition | `{className, classType}` | Generate base properties |

---

## 5. Security Hooks

| Hook Name | Trigger | Payload | Default Handlers |
|---|---|---|---|
| `auth.login.success` | User authenticated | `{operatorId, accessGroup, ip, userAgent}` | Update last login, audit log |
| `auth.login.failed` | Authentication failed | `{username, ip, reason}` | Increment attempts, check lockout |
| `auth.session.created` | New session started | `{sessionId, operatorId}` | Initialize clipboard |
| `auth.session.expired` | Session timed out | `{sessionId, operatorId}` | Cleanup resources |
| `auth.logout` | User logged out | `{sessionId, operatorId}` | Cleanup, audit |
| `security.access.granted` | Access check passed | `{operatorId, resource, action}` | Audit (if sensitive) |
| `security.access.denied` | Access check failed | `{operatorId, resource, action, reason}` | Audit, alert if pattern |
| `security.privilege.used` | Privilege exercised | `{operatorId, privilege, context}` | Audit sensitive operations |
| `operator.created` | New operator provisioned | `{operatorId, accessGroups}` | Send welcome email |
| `operator.deactivated` | Operator disabled | `{operatorId, reason}` | Revoke sessions |
| `operator.password.changed` | Password updated | `{operatorId}` | Invalidate old sessions |

---

## 6. AI/Agent Hooks

| Hook Name | Trigger | Payload | Default Handlers |
|---|---|---|---|
| `agent.invoked` | AI agent activated | `{agentId, caseId, task}` | Start trace session |
| `agent.action.planned` | Agent plans an action | `{agentId, action, reasoning, confidence}` | Log to tracer |
| `agent.action.executed` | Agent performs action | `{agentId, toolId, input, output}` | Update trace, check constraints |
| `agent.action.blocked` | Agent action needs approval | `{agentId, action, reason}` | Route to human operator |
| `agent.escalated` | Agent can't proceed | `{agentId, caseId, reason}` | Assign to human, notify |
| `agent.completed` | Agent finishes task | `{agentId, caseId, result, tokensUsed}` | Close trace, update metrics |
| `agent.error` | Agent encounters error | `{agentId, error}` | Fallback to manual, alert |
| `prediction.requested` | Prediction model invoked | `{modelId, input}` | Log for feedback |
| `prediction.completed` | Prediction returned | `{modelId, output, confidence}` | Apply result, log |
| `prediction.feedback` | Outcome feedback received | `{modelId, predictionId, actualOutcome}` | Update adaptive model |
| `blueprint.phase.completed` | Blueprint generation step done | `{sessionId, phase, artifacts}` | Advance to next phase |
| `genconnect.request` | LLM API called | `{configId, prompt, tokens}` | Log usage |
| `genconnect.response` | LLM response received | `{configId, response, tokens, latency}` | Cache, log costs |

---

## 7. SLA & Notification Hooks

| Hook Name | Trigger | Payload | Default Handlers |
|---|---|---|---|
| `sla.timer.started` | SLA monitoring begins | `{caseId, slaId, goalTime, deadlineTime}` | Register timer |
| `sla.goal.approaching` | 80% of goal time elapsed | `{caseId, slaId, remainingMinutes}` | Warning notification |
| `sla.goal.reached` | Goal time exceeded | `{caseId, slaId}` | Execute goal action |
| `sla.deadline.reached` | Deadline time exceeded | `{caseId, slaId}` | Execute deadline action |
| `sla.passed.deadline` | Passed-deadline exceeded | `{caseId, slaId}` | Execute critical escalation |
| `sla.timer.stopped` | SLA monitoring ends | `{caseId, slaId, reason}` | Record final metrics |
| `notification.queued` | Notification scheduled | `{templateId, recipient, channel}` | Add to delivery queue |
| `notification.sent` | Notification delivered | `{notificationId, channel}` | Update status |
| `notification.failed` | Notification delivery failed | `{notificationId, error}` | Retry or alert |
| `notification.read` | In-app notification read | `{notificationId, operatorId}` | Update read status |

---

## Hook Registration Pattern

```java
// Hook registration via annotation
@Component
public class HookRegistry {
    
    // Register custom hook handler
    @HookHandler(event = "case.created", priority = 10)
    public void onCaseCreated(CaseCreatedEvent event) {
        // Custom logic
    }
    
    // Register conditional hook
    @HookHandler(event = "case.stage.entered", 
                 condition = "event.stageName == 'Approval'")
    public void onApprovalStageEntered(CaseStageEnteredEvent event) {
        // Only fires for Approval stage
    }
}

// Custom annotation
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface HookHandler {
    String event();
    int priority() default 0;
    String condition() default "";
    boolean async() default true;
}
```

## Hook Configuration (YAML)

```yaml
hooks:
  case.created:
    handlers:
      - name: startPrimaryFlow
        class: com.example.hooks.CaseCreatedFlowStarter
        async: true
        priority: 1
      - name: auditLog
        class: com.example.hooks.AuditLogger
        async: true
        priority: 2
      - name: sendWelcomeNotification
        class: com.example.hooks.WelcomeNotifier
        async: true
        priority: 3
        condition: "event.caseType == 'LoanApplication'"
  
  sla.deadline.reached:
    handlers:
      - name: escalateToManager
        class: com.example.hooks.SLAEscalator
        async: false  # Synchronous - must complete before proceeding
        priority: 1