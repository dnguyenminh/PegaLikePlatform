package com.antigravity.pega.service;

import com.antigravity.pega.engine.event.CaseEvent;
import com.antigravity.pega.engine.event.SLAEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
@RequiredArgsConstructor
@Slf4j
public class NotificationEventListener {

    private final NotificationService notificationService;

    @Async
    @EventListener
    public void handleCaseEvent(CaseEvent event) {
        log.info("Handling CaseEvent for notifications: {}", event.eventType());
        
        if (event instanceof CaseEvent.CaseAssigned assigned) {
            notificationService.pushInApp(
                assigned.assigneeId(),
                "New Assignment",
                "Case " + assigned.caseId() + " has been assigned to you.",
                "/cases/" + assigned.caseId()
            );
        } else if (event instanceof CaseEvent.CaseResolved resolved) {
            notificationService.pushInApp(
                resolved.operatorId(),
                "Case Resolved",
                "Case " + resolved.caseId() + " has been resolved with status: " + resolved.resolution(),
                "/cases/" + resolved.caseId()
            );
        }
    }

    @Async
    @EventListener
    public void handleSLAEvent(SLAEvent event) {
        log.info("Handling SLAEvent for notifications: {}", event.eventType());
        
        if (event instanceof SLAEvent.SLAGoalReached goal) {
            notificationService.pushInApp(
                goal.operatorId(),
                "SLA Goal Reached",
                "Goal for case " + goal.caseId() + " has been reached.",
                "/cases/" + goal.caseId()
            );
        } else if (event instanceof SLAEvent.SLADeadlineReached deadline) {
            notificationService.pushInApp(
                deadline.operatorId(),
                "SLA Deadline Reached",
                "Deadline for case " + deadline.caseId() + " is here! Action required.",
                "/cases/" + deadline.caseId()
            );
        }
    }
}
