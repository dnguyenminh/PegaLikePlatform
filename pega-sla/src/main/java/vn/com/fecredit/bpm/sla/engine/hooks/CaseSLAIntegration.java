package vn.com.fecredit.bpm.sla.engine.hooks;

import vn.com.fecredit.bpm.sla.domain.SLAInstance;
import vn.com.fecredit.bpm.sla.domain.SLAStatus;
import vn.com.fecredit.bpm.sla.engine.SLAInstanceEngine;
import vn.com.fecredit.bpm.sla.repository.SLAInstanceRepository;
import vn.com.fecredit.bpm.core.engine.event.CaseEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

import java.util.UUID;
import java.util.stream.Stream;

/**
 * CaseSLAIntegration — tích hợp SLA Engine với Case lifecycle.
 * Tự động pause/resume SLA khi Case chuyển sang/từ Pending.
 * Stops SLA monitoring when Case is resolved or withdrawn.
 *
 * <p>Uses {@link SLAInstanceRepository} to find SLA instances by status,
 * then delegates to {@link SLAInstanceEngine} for timer operations.
 */
@Component
public class CaseSLAIntegration {

    private static final Logger log = LoggerFactory.getLogger(CaseSLAIntegration.class);

    private final SLAInstanceEngine slaInstanceEngine;
    private final SLAInstanceRepository slaInstanceRepository;

    public CaseSLAIntegration(SLAInstanceEngine slaInstanceEngine,
                              SLAInstanceRepository slaInstanceRepository) {
        this.slaInstanceEngine = slaInstanceEngine;
        this.slaInstanceRepository = slaInstanceRepository;
    }

    /**
     * Listen for CaseAdvanced events.
     * <ul>
     *   <li>If toStatus starts with "Pending" → pause all ACTIVE SLA timers</li>
     *   <li>If fromStatus starts with "Pending" → resume all PAUSED SLA timers</li>
     * </ul>
     */
    @Async
    @EventListener
    public void onCaseAdvanced(CaseEvent.CaseAdvanced event) {
        String caseId = event.caseId();
        String fromStatus = event.fromStatus();
        String toStatus = event.toStatus();

        if (toStatus != null && toStatus.startsWith("Pending")) {
            log.info("[SLA-INTEGRATION] Case {} → {}, pausing active SLA timers", caseId, toStatus);
            slaInstanceRepository.findByStatus(SLAStatus.ACTIVE).stream()
                    .map(SLAInstance::getAssignmentId)
                    .distinct()
                    .forEach(slaInstanceEngine::pauseSLA);
        } else if (fromStatus != null && fromStatus.startsWith("Pending")) {
            log.info("[SLA-INTEGRATION] Case {} ← {} (→ {}), resuming paused SLA timers",
                    caseId, fromStatus, toStatus);
            slaInstanceRepository.findByStatus(SLAStatus.PAUSED).stream()
                    .map(SLAInstance::getAssignmentId)
                    .distinct()
                    .forEach(slaInstanceEngine::resumeSLA);
        }
    }

    /**
     * Listen for CaseResolved events → stop SLA monitoring for all active/paused instances.
     */
    @Async
    @EventListener
    public void onCaseResolved(CaseEvent.CaseResolved event) {
        String caseId = event.caseId();
        log.info("[SLA-INTEGRATION] Case {} resolved ({}), stopping SLA monitoring",
                caseId, event.resolution());
        stopAllSLAMonitoring();
    }

    /**
     * Listen for CaseWithdrawn events → stop SLA monitoring for all active/paused instances.
     */
    @Async
    @EventListener
    public void onCaseWithdrawn(CaseEvent.CaseWithdrawn event) {
        String caseId = event.caseId();
        log.info("[SLA-INTEGRATION] Case {} withdrawn, stopping SLA monitoring", caseId);
        stopAllSLAMonitoring();
    }

    private void stopAllSLAMonitoring() {
        Stream.concat(
                slaInstanceRepository.findByStatus(SLAStatus.ACTIVE).stream(),
                slaInstanceRepository.findByStatus(SLAStatus.PAUSED).stream()
        )
        .map(SLAInstance::getAssignmentId)
        .distinct()
        .forEach(assignmentId -> {
            log.debug("[SLA-INTEGRATION] Stopping SLA for assignment={}", assignmentId);
            slaInstanceEngine.stopSLAMonitoring(assignmentId);
        });
    }
}
