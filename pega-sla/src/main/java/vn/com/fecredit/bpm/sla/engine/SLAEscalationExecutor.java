package vn.com.fecredit.bpm.sla.engine;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.lang.Nullable;
import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.command.*;
import vn.com.fecredit.bpm.sla.domain.SLAInstance;
import vn.com.fecredit.bpm.sla.domain.sla.SLAAction;

import java.time.Instant;
import java.util.List;
import java.util.Map;

/**
 * Executes SLA escalation actions parsed from JSON definitions.
 * Dispatches to appropriate services: notification, reassignment, urgency change, auto-resolve.
 *
 * <p>Design spec §7: Escalation actions fire when goal/deadline/passed-deadline milestones are reached.
 * Uses {@link RuleCommandExecutor} for Activity (RunActivity) and Correspondence (Notify) invocations.
 */
@Component
public class SLAEscalationExecutor {

    private static final Logger log = LoggerFactory.getLogger(SLAEscalationExecutor.class);

    private final ApplicationEventPublisher eventPublisher;
    private final ObjectMapper objectMapper;
    @Nullable private final RuleCommandExecutor commandExecutor;

    public SLAEscalationExecutor(ApplicationEventPublisher eventPublisher,
                                  ObjectMapper objectMapper,
                                  @Nullable @org.springframework.context.annotation.Lazy RuleCommandExecutor commandExecutor) {
        this.eventPublisher = eventPublisher;
        this.objectMapper = objectMapper;
        this.commandExecutor = commandExecutor;
    }

    /**
     * Execute escalation actions from JSON definition.
     *
     * @param actionsJson JSON array of action objects
     * @param instance    the SLA instance being escalated
     * @param milestone   which milestone triggered (GOAL, DEADLINE, PASSED_DEADLINE)
     */
    public void executeActions(String actionsJson, SLAInstance instance, String milestone) {
        if (actionsJson == null || actionsJson.isBlank()) return;

        try {
            List<Map<String, String>> actions = objectMapper.readValue(
                    actionsJson, new TypeReference<>() {});

            for (Map<String, String> actionMap : actions) {
                String actionType = actionMap.getOrDefault("action", "");
                executeAction(actionType, actionMap, instance, milestone);
            }
        } catch (Exception e) {
            log.error("[SLA-Escalation] Failed to parse/execute actions for instance={}: {}",
                    instance.getId(), e.getMessage());
        }
    }

    /**
     * Execute a typed SLAAction (from sealed interface).
     * Uses RuleCommandExecutor for Activity (Escalate/Reroute/AutoResolve) and Correspondence (Notify).
     */
    public void executeAction(SLAAction action, SLAInstance instance, String milestone) {
        String caseId = instance.getCaseId();
        String appliesTo = "Work-" + (caseId != null ? caseId : instance.getAssignmentId());

        switch (action) {
            case SLAAction.NotifyAction notify -> {
                log.info("[SLA-Escalation] NOTIFY: channel={}, template={}, recipient={} (milestone={})",
                        notify.channel(), notify.templateName(), notify.recipientId(), milestone);
                if (commandExecutor != null) {
                    var cmd = new InvokeCorrespondenceCommand(
                            notify.templateName(), appliesTo, notify.channel(),
                            Map.of("recipientId", notify.recipientId(), "milestone", milestone));
                    var ctx = new ExecutionContext(caseId, null, null, null);
                    commandExecutor.execute(cmd, ctx);
                } else {
                    eventPublisher.publishEvent(new SLANotificationEvent(
                            instance.getAssignmentId().toString(), caseId,
                            notify.channel(), notify.templateName(), notify.recipientId(),
                            milestone, Instant.now()));
                }
            }
            case SLAAction.EscalateAction escalate -> {
                log.info("[SLA-Escalation] ESCALATE: to={}, reason={} (milestone={})",
                        escalate.escalateTo(), escalate.reason(), milestone);
                if (commandExecutor != null) {
                    var cmd = new InvokeActivityCommand(
                            "SLA-Escalate", appliesTo,
                            Map.of("escalateTo", escalate.escalateTo(),
                                    "reason", escalate.reason(), "milestone", milestone),
                            false);
                    var ctx = new ExecutionContext(caseId, null, null, null);
                    commandExecutor.execute(cmd, ctx);
                } else {
                    eventPublisher.publishEvent(new SLAEscalationEvent(
                            instance.getAssignmentId().toString(), caseId,
                            escalate.escalateTo(), escalate.reason(), milestone, Instant.now()));
                }
            }
            case SLAAction.RerouteAction reroute -> {
                log.info("[SLA-Escalation] REROUTE: target={}, strategy={} (milestone={})",
                        reroute.targetWorkbasket(), reroute.routingStrategy(), milestone);
                if (commandExecutor != null) {
                    var cmd = new InvokeActivityCommand(
                            "SLA-Reroute", appliesTo,
                            Map.of("targetWorkbasket", reroute.targetWorkbasket(),
                                    "routingStrategy", reroute.routingStrategy(), "milestone", milestone),
                            false);
                    var ctx = new ExecutionContext(caseId, null, null, null);
                    commandExecutor.execute(cmd, ctx);
                } else {
                    eventPublisher.publishEvent(new SLARerouteEvent(
                            instance.getAssignmentId().toString(), caseId,
                            reroute.targetWorkbasket(), reroute.routingStrategy(),
                            milestone, Instant.now()));
                }
            }
            case SLAAction.AutoResolveAction resolve -> {
                log.info("[SLA-Escalation] AUTO-RESOLVE: resolution={} (milestone={})",
                        resolve.resolution(), milestone);
                if (commandExecutor != null) {
                    var cmd = new InvokeActivityCommand(
                            "SLA-AutoResolve", appliesTo,
                            Map.of("resolution", resolve.resolution(),
                                    "comment", resolve.comment(), "milestone", milestone),
                            false);
                    var ctx = new ExecutionContext(caseId, null, null, null);
                    commandExecutor.execute(cmd, ctx);
                } else {
                    eventPublisher.publishEvent(new SLAAutoResolveEvent(
                            instance.getAssignmentId().toString(), caseId,
                            resolve.resolution(), resolve.comment(), milestone, Instant.now()));
                }
            }
        }
    }

    private void executeAction(String actionType, Map<String, String> actionMap,
                                SLAInstance instance, String milestone) {
        switch (actionType.toUpperCase()) {
            case "NOTIFY" -> executeAction(new SLAAction.NotifyAction(
                    actionMap.getOrDefault("channel", "IN_APP"),
                    actionMap.getOrDefault("template", ""),
                    actionMap.getOrDefault("to", "")), instance, milestone);
            case "ESCALATE" -> executeAction(new SLAAction.EscalateAction(
                    actionMap.getOrDefault("to", ""),
                    actionMap.getOrDefault("reason", "SLA " + milestone)), instance, milestone);
            case "REASSIGN", "REROUTE" -> executeAction(new SLAAction.RerouteAction(
                    actionMap.getOrDefault("to", ""),
                    actionMap.getOrDefault("strategy", "DIRECT")), instance, milestone);
            case "AUTO_RESOLVE" -> executeAction(new SLAAction.AutoResolveAction(
                    actionMap.getOrDefault("resolution", "Resolved-Timeout"),
                    actionMap.getOrDefault("comment", "Auto-resolved by SLA")), instance, milestone);
            default -> log.warn("[SLA-Escalation] Unknown action type: {}", actionType);
        }
    }

    // ── Events published by escalation executor ──

    public record SLANotificationEvent(String assignmentId, String caseId, String channel,
                                        String templateName, String recipientId,
                                        String milestone, Instant timestamp) {}

    public record SLAEscalationEvent(String assignmentId, String caseId, String escalateTo,
                                      String reason, String milestone, Instant timestamp) {}

    public record SLARerouteEvent(String assignmentId, String caseId, String targetWorkbasket,
                                   String routingStrategy, String milestone, Instant timestamp) {}

    public record SLAAutoResolveEvent(String assignmentId, String caseId, String resolution,
                                       String comment, String milestone, Instant timestamp) {}
}
