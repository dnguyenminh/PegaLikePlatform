---
name: reporting-devops
description: Expert skill for building Reporting/BI dashboards, SLA monitoring, DevOps environment management, and Ruleset versioning mirroring Pega Infinity 25.
version: "1.0"
tags: [reporting, devops, sla, versioning, monitoring, pega-clone]
---

# Reporting, SLA & DevOps Skill

This skill enables the AI agent to build **Reporting/BI**, **SLA Management**, **DevOps**, and **Environment Management** capabilities replicating **Pega Infinity '25** operational tooling.

## 1. Report Definition Schema

```java
public record ReportDefinitionRule(
    String id,
    String name,
    String description,
    String className,              // Source class for data
    String rulesetName,
    String rulesetVersion,
    ReportType reportType,
    List<ReportColumnDef> columns,
    List<ReportFilterDef> filters,
    List<ReportSortDef> sorts,
    List<ReportGroupDef> groupBy,
    List<ReportAggregateDef> aggregates,
    String customSQL,              // Optional override
    PaginationConfig pagination,
    ChartConfig chart,
    boolean isPublic,
    String accessWhenRule
) {}

public enum ReportType {
    LIST, SUMMARY, CHART, DASHBOARD_WIDGET, EXPORT
}

public record ReportColumnDef(
    String propertyRef,
    String heading,
    String displayFormat,          // "TEXT" | "DATE" | "CURRENCY" | "PERCENTAGE"
    int width,
    boolean visible,
    String linkAction              // Action when clicked
) {}

public record ReportFilterDef(
    String propertyRef,
    String operator,               // "=" | "!=" | ">" | "<" | "LIKE" | "IN" | "BETWEEN"
    String value,
    String parameterName,          // For user-supplied filters
    boolean isRequired,
    String logicGate               // "AND" | "OR"
) {}

public record ChartConfig(
    String chartType,              // "BAR" | "LINE" | "PIE" | "DONUT" | "AREA" | "SCATTER"
    String xAxis,
    String yAxis,
    String seriesProperty,
    Map<String, String> colorMapping,
    boolean showLegend,
    boolean showLabels,
    boolean animate
) {}
```

## 2. SLA (Service Level Agreement) Schema

```java
public record SLADefinition(
    String id,
    String name,
    String rulesetName,
    String rulesetVersion,
    SLAInterval goal,              // Target completion time
    SLAInterval deadline,          // Must-complete-by time
    SLAInterval passedDeadline,    // Overdue escalation
    boolean repeatGoal,            // Re-trigger goal if still open
    int repeatGoalCount,
    // Actions
    SLAAction goalAction,
    SLAAction deadlineAction,
    SLAAction passedDeadlineAction,
    // Calculation
    String serviceCalendarRef,     // Business hours calendar
    boolean excludeWeekends,
    boolean excludeHolidays
) {}

public record SLAInterval(
    int days,
    int hours,
    int minutes
) {}

public sealed interface SLAAction permits
    NotifyAction, EscalateAction, RerouteAction, AutoResolveAction {
    
    record NotifyAction(
        String recipientExpression,
        String emailTemplateId,
        String notificationType     // "EMAIL" | "PUSH" | "SMS"
    ) implements SLAAction {}
    
    record EscalateAction(
        String escalateToExpression,
        int increaseUrgencyBy
    ) implements SLAAction {}
    
    record RerouteAction(
        String newAssigneeExpression,
        String newQueueId
    ) implements SLAAction {}
    
    record AutoResolveAction(
        String resolutionStatus,
        String resolutionNote
    ) implements SLAAction {}
}

public record ServiceCalendar(
    String id,
    String name,
    String timeZone,
    List<BusinessHours> weeklyHours,
    List<Holiday> holidays
) {}

public record BusinessHours(
    DayOfWeek day,
    LocalTime startTime,
    LocalTime endTime
) {}

public record Holiday(
    String name,
    LocalDate date,
    boolean recurring
) {}
```

## 3. SLA Timer Engine

```java
// SLA processing using Virtual Threads
public class SLATimerEngine {
    
    // Schedule SLA checks using virtual thread executor
    public void startSLAMonitoring(CaseInstance caseInstance, SLADefinition sla) {
        Thread.startVirtualThread(() -> {
            // Calculate absolute deadlines based on service calendar
            Instant goalTime = calculateDeadline(caseInstance.createdAt(), sla.goal(), sla.serviceCalendarRef());
            Instant deadlineTime = calculateDeadline(caseInstance.createdAt(), sla.deadline(), sla.serviceCalendarRef());
            
            // Monitor loop
            while (caseInstance.isOpen()) {
                Instant now = Instant.now();
                if (now.isAfter(goalTime) && !goalFired) {
                    fireGoalAction(caseInstance, sla);
                }
                if (now.isAfter(deadlineTime) && !deadlineFired) {
                    fireDeadlineAction(caseInstance, sla);
                }
                Thread.sleep(Duration.ofMinutes(1)); // Check interval
            }
        });
    }
}
```

## 4. Dashboard Framework

```java
public record DashboardDefinition(
    String id,
    String name,
    String portalType,             // "MANAGER" | "ADMIN" | "EXECUTIVE"
    List<DashboardSlot> slots,
    String refreshIntervalSec,
    String accessGroupRequired
) {}

public record DashboardSlot(
    String id,
    int row,
    int column,
    int width,                     // Grid columns (1-12)
    int height,                    // Grid rows
    DashboardWidget widget
) {}

public sealed interface DashboardWidget permits
    KPIWidget, ChartWidget, WorklistWidget, TableWidget, 
    SLAGaugeWidget, PulseWidget, CustomWidget {
    
    record KPIWidget(
        String title,
        String dataPageRef,
        String valueExpression,
        String unit,               // "$", "%", "cases"
        String trendExpression,
        String color
    ) implements DashboardWidget {}
    
    record ChartWidget(
        String title,
        String reportDefinitionId,
        ChartConfig chartConfig
    ) implements DashboardWidget {}
    
    record SLAGaugeWidget(
        String title,
        String caseTypeFilter,
        String[] statusFilter
    ) implements DashboardWidget {}
    
    record PulseWidget(
        String title,
        String caseId,             // Show activity feed for case
        int maxEntries
    ) implements DashboardWidget {}
    
    record WorklistWidget(
        String title,
        String operatorOrQueue,
        String[] statusFilter,
        int maxItems
    ) implements DashboardWidget {}
    
    record TableWidget(
        String title,
        String reportDefinitionId,
        int pageSize
    ) implements DashboardWidget {}
    
    record CustomWidget(
        String title,
        String componentRef,      // Custom React component
        Map<String, Object> props
    ) implements DashboardWidget {}
}
```

## 5. DevOps & Environment Management

### 5.1 Ruleset Versioning
```java
public record RulesetDefinition(
    String name,
    String majorVersion,           // "01"
    String minorVersion,           // "01"
    String patchVersion,           // "01"
    String status,                 // "OPEN" | "LOCKED" | "AVAILABLE"
    String description,
    List<String> dependsOn,        // Other rulesets required
    String owner,
    LocalDateTime createdAt,
    LocalDateTime lockedAt
) {}

// Version lifecycle
// OPEN → (development) → LOCKED → (tested) → AVAILABLE → (production)
```

### 5.2 Application Profile
```java
public record ApplicationDefinition(
    String name,
    String version,
    String description,
    String organization,
    String division,
    List<String> builtOnApplications,  // Parent applications
    List<RulesetEntry> rulesetList,
    List<String> accessGroupIds,
    Map<String, String> settings,
    DeploymentConfig deployment
) {}

public record DeploymentConfig(
    String targetEnvironment,      // "DEV" | "TEST" | "STAGING" | "PROD"
    List<String> rulesetsToDeploy,
    boolean runValidation,
    boolean runGuardrails,
    String approvalRequired,
    List<PreDeployCheck> checks
) {}

public sealed interface PreDeployCheck permits
    GuardrailCheck, TestSuiteCheck, PerformanceCheck, SecurityCheck {
    record GuardrailCheck(int minScore) implements PreDeployCheck {}
    record TestSuiteCheck(String testSuiteId) implements PreDeployCheck {}
    record PerformanceCheck(int maxResponseTimeMs) implements PreDeployCheck {}
    record SecurityCheck(boolean scanForVulnerabilities) implements PreDeployCheck {}
}
```

### 5.3 Guardrails & Best Practices
```java
public record GuardrailResult(
    int overallScore,              // 0-100
    List<GuardrailViolation> violations,
    List<GuardrailWarning> warnings
) {}

public record GuardrailViolation(
    String ruleId,
    String ruleName,
    String category,               // "PERFORMANCE" | "SECURITY" | "MAINTAINABILITY"
    String severity,               // "CRITICAL" | "HIGH" | "MEDIUM" | "LOW"
    String description,
    String recommendation
) {}
```

## 6. Notification Service

```java
public record NotificationTemplate(
    String id,
    String name,
    String channel,                // "EMAIL" | "SMS" | "PUSH" | "IN_APP"
    String subject,
    String bodyTemplate,           // Handlebars/Mustache template
    List<String> requiredParams,
    String fromAddress,
    String replyToAddress
) {}

public record NotificationEvent(
    String templateId,
    String recipientExpression,    // Operator ID or expression
    Map<String, Object> parameters,
    String priority,               // "HIGH" | "NORMAL" | "LOW"
    String caseId,
    LocalDateTime scheduledFor
) {}
```

## 7. REST API Contract

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/reports` | Create report definition |
| GET | `/api/v1/reports/{id}/execute` | Run report and get results |
| GET | `/api/v1/reports/{id}/export/{format}` | Export as CSV/PDF/Excel |
| GET | `/api/v1/sla/active` | List active SLA timers |
| GET | `/api/v1/sla/breached` | List breached SLAs |
| POST | `/api/v1/dashboards` | Create dashboard |
| GET | `/api/v1/dashboards/{id}/data` | Get dashboard widget data |
| GET | `/api/v1/rulesets` | List rulesets |
| POST | `/api/v1/rulesets/{name}/lock` | Lock ruleset version |
| POST | `/api/v1/rulesets/{name}/promote` | Promote to AVAILABLE |
| POST | `/api/v1/deploy` | Deploy application to environment |
| GET | `/api/v1/deploy/{id}/status` | Check deployment status |
| POST | `/api/v1/guardrails/check` | Run guardrail checks |
| POST | `/api/v1/notifications/send` | Send notification |
| GET | `/api/v1/notifications/inbox/{operatorId}` | Get notifications |

## 8. Event Hooks

- `sla.goal.reached` → Execute goal action
- `sla.deadline.reached` → Execute deadline action
- `sla.passed.deadline` → Execute passed deadline action
- `report.executed` → Cache results, log metrics
- `ruleset.locked` → Prevent further edits
- `ruleset.promoted` → Update application stacks
- `deploy.started` → Run pre-checks
- `deploy.completed` → Verify health
- `deploy.failed` → Rollback, alert team
- `guardrail.violation` → Block deployment if critical
- `notification.sent` → Log delivery status
- `notification.failed` → Retry or alert