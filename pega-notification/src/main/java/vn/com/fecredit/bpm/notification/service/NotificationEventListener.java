package vn.com.fecredit.bpm.notification.service;

import vn.com.fecredit.bpm.core.engine.event.CaseEvent;
import vn.com.fecredit.bpm.core.engine.event.SLAEvent;
import vn.com.fecredit.bpm.notification.domain.NotificationResult;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

/**
 * Notification queue that listens to domain events (case.created, case.resolved, etc.)
 * and triggers correspondence-based notifications.
 * <p>
 * For each event type, attempts to resolve a matching Rule-Obj-Corr rule and send it.
 * Falls back to in-app push notifications when no correspondence rule is configured.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class NotificationEventListener {

    private final NotificationService notificationService;
    private final CorrespondenceService correspondenceService;

    @Async
    @EventListener
    public void handleCaseCreated(CaseEvent.CaseCreated event) {
        log.info("Notification queue: handling case.created for {}", event.caseId());
        Map<String, Object> props = buildCaseProps(event.caseId(), event.operatorId());
        props.put("caseType", event.caseTypeId());

        trySendCorrespondence("CaseCreatedNotification", event.caseId(), "case.created", props);
    }

    @Async
    @EventListener
    public void handleCaseAssigned(CaseEvent.CaseAssigned event) {
        log.info("Notification queue: handling case.assigned for {}", event.caseId());
        Map<String, Object> props = buildCaseProps(event.caseId(), event.operatorId());
        props.put("assigneeId", event.assigneeId());
        props.put("queueId", event.queueId() != null ? event.queueId() : "");
        props.put("routingType", event.routingType() != null ? event.routingType() : "");

        boolean sent = trySendCorrespondence("CaseAssignedNotification", event.caseId(), "case.assigned", props);
        if (!sent) {
            // Fallback: push in-app notification
            notificationService.pushInApp(
                    event.assigneeId(),
                    "New Assignment",
                    "Case " + event.caseId() + " has been assigned to you.",
                    "/cases/" + event.caseId()
            );
        }
    }

    @Async
    @EventListener
    public void handleCaseResolved(CaseEvent.CaseResolved event) {
        log.info("Notification queue: handling case.resolved for {}", event.caseId());
        Map<String, Object> props = buildCaseProps(event.caseId(), event.operatorId());
        props.put("resolution", event.resolution());
        props.put("resolvedBy", event.resolvedBy() != null ? event.resolvedBy() : "");

        boolean sent = trySendCorrespondence("CaseResolvedNotification", event.caseId(), "case.resolved", props);
        if (!sent) {
            notificationService.pushInApp(
                    event.operatorId(),
                    "Case Resolved",
                    "Case " + event.caseId() + " has been resolved: " + event.resolution(),
                    "/cases/" + event.caseId()
            );
        }
    }

    @Async
    @EventListener
    public void handleCaseStageEntered(CaseEvent.CaseStageEntered event) {
        log.info("Notification queue: handling case.stage.entered for {}", event.caseId());
        Map<String, Object> props = buildCaseProps(event.caseId(), event.operatorId());
        props.put("stageName", event.stageName());
        props.put("previousStage", event.previousStage() != null ? event.previousStage() : "");

        trySendCorrespondence("CaseStageEnteredNotification", event.caseId(), "case.stage.entered", props);
    }

    @Async
    @EventListener
    public void handleSLAGoalReached(SLAEvent.SLAGoalReached event) {
        log.info("Notification queue: handling sla.goal.reached for {}", event.caseId());
        Map<String, Object> props = buildCaseProps(event.caseId(), event.operatorId());
        props.put("slaId", event.slaId());

        boolean sent = trySendCorrespondence("SLAGoalNotification", event.caseId(), "sla.goal.reached", props);
        if (!sent) {
            notificationService.pushInApp(
                    event.operatorId(),
                    "SLA Goal Reached",
                    "Goal for case " + event.caseId() + " has been reached.",
                    "/cases/" + event.caseId()
            );
        }
    }

    @Async
    @EventListener
    public void handleSLADeadlineReached(SLAEvent.SLADeadlineReached event) {
        log.info("Notification queue: handling sla.deadline.reached for {}", event.caseId());
        Map<String, Object> props = buildCaseProps(event.caseId(), event.operatorId());
        props.put("slaId", event.slaId());

        boolean sent = trySendCorrespondence("SLADeadlineNotification", event.caseId(), "sla.deadline.reached", props);
        if (!sent) {
            notificationService.pushInApp(
                    event.operatorId(),
                    "SLA Deadline Reached",
                    "Deadline for case " + event.caseId() + " is here! Action required.",
                    "/cases/" + event.caseId()
            );
        }
    }

    // --- Helpers ---

    /**
     * Attempt to send a correspondence rule. Returns true if a rule was found and sent.
     */
    private boolean trySendCorrespondence(String correspondenceName, String caseId,
                                          String eventType, Map<String, Object> props) {
        try {
            NotificationResult result = correspondenceService.sendCorrespondence(
                    correspondenceName, "@baseclass", props, caseId, eventType);
            if (result.status() == NotificationResult.NotificationStatus.FAILED
                    && result.errorMessage() != null
                    && result.errorMessage().contains("not found")) {
                return false;
            }
            return result.status() != NotificationResult.NotificationStatus.FAILED;
        } catch (Exception e) {
            log.debug("No correspondence rule for {}: {}", correspondenceName, e.getMessage());
            return false;
        }
    }

    private Map<String, Object> buildCaseProps(String caseId, String operatorId) {
        Map<String, Object> props = new HashMap<>();
        props.put("caseId", caseId != null ? caseId : "");
        props.put("operatorId", operatorId != null ? operatorId : "");
        return props;
    }
}
