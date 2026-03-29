package vn.com.fecredit.bpm.sla.engine.hooks;

import vn.com.fecredit.bpm.core.engine.event.SLAEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

/**
 * Event handlers for SLA-related events.
 */
@Component
public class SLAEventHandler {

    private static final Logger log = LoggerFactory.getLogger(SLAEventHandler.class);

    @Async
    @EventListener
    public void onSLAGoalReached(SLAEvent.SLAGoalReached event) {
        log.warn("[SLA-HOOK] GOAL reached for case: {} (sla={})", event.caseId(), event.slaId());
        // TODO: Send reminder notification
        // TODO: Update case urgency
    }

    @Async
    @EventListener
    public void onSLADeadlineReached(SLAEvent.SLADeadlineReached event) {
        log.error("[SLA-HOOK] DEADLINE reached for case: {} (sla={})", event.caseId(), event.slaId());
        // TODO: Escalate to manager
        // TODO: Increase urgency significantly
    }

    @Async
    @EventListener
    public void onSLAPassedDeadline(SLAEvent.SLAPassedDeadline event) {
        log.error("[SLA-HOOK] PASSED DEADLINE for case: {} (sla={})", event.caseId(), event.slaId());
        // TODO: Auto-reassign to VP
        // TODO: Send critical alert
    }
}