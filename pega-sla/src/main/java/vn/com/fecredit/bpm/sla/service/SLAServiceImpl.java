package vn.com.fecredit.bpm.sla.service;

import vn.com.fecredit.bpm.core.engine.event.CaseEvent;
import vn.com.fecredit.bpm.sla.domain.SLAInstance;
import vn.com.fecredit.bpm.sla.domain.SLAStatus;
import vn.com.fecredit.bpm.sla.engine.SLAInstanceEngine;
import vn.com.fecredit.bpm.sla.repository.SLADefinitionRepository;
import vn.com.fecredit.bpm.sla.repository.SLAInstanceRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * SLA Service implementation — orchestrates SLA lifecycle.
 *
 * <p>Design spec §7 — Requirements: A14.2, D8.1-D8.6.
 *
 * <ul>
 *   <li>{@code attachSLA} — attach SLA to assignment by rule name</li>
 *   <li>{@code attachSLAForCase} — attach case-level SLA</li>
 *   <li>{@code pauseSLA / resumeSLA} — pause/resume timers</li>
 *   <li>{@code checkAndEscalate} — scheduled every 60 seconds</li>
 *   <li>Event listeners for case lifecycle integration</li>
 * </ul>
 */
@Service
@Transactional
public class SLAServiceImpl implements SLAService {

    private static final Logger log = LoggerFactory.getLogger(SLAServiceImpl.class);

    private final SLAInstanceEngine slaInstanceEngine;
    private final SLADefinitionRepository slaDefinitionRepository;
    private final SLAInstanceRepository slaInstanceRepository;

    public SLAServiceImpl(SLAInstanceEngine slaInstanceEngine,
                          SLADefinitionRepository slaDefinitionRepository,
                          SLAInstanceRepository slaInstanceRepository) {
        this.slaInstanceEngine = slaInstanceEngine;
        this.slaDefinitionRepository = slaDefinitionRepository;
        this.slaInstanceRepository = slaInstanceRepository;
    }

    @Override
    public SLAInstance attachSLA(UUID assignmentId, String slaRuleName) {
        var def = slaDefinitionRepository.findByName(slaRuleName)
                .orElseThrow(() -> new IllegalArgumentException(
                        "SLA definition not found: " + slaRuleName));
        log.info("[SLAService] Attaching SLA rule={} to assignment={}", slaRuleName, assignmentId);
        return slaInstanceEngine.attachSLA(assignmentId, slaRuleName, def.getId());
    }

    /**
     * Attach a case-level SLA. Uses a synthetic assignment ID derived from case ID.
     */
    public SLAInstance attachSLAForCase(String caseId, String slaRuleName) {
        var def = slaDefinitionRepository.findByName(slaRuleName)
                .orElseThrow(() -> new IllegalArgumentException(
                        "SLA definition not found: " + slaRuleName));
        UUID syntheticAssignmentId = UUID.nameUUIDFromBytes(("case:" + caseId).getBytes());
        SLAInstance instance = slaInstanceEngine.attachSLA(syntheticAssignmentId, slaRuleName, def.getId());
        instance.setCaseId(caseId);
        instance.setSlaLevel("CASE");
        slaInstanceRepository.save(instance);
        log.info("[SLAService] Attached case-level SLA rule={} to case={}", slaRuleName, caseId);
        return instance;
    }

    /**
     * Get current SLA status for an assignment.
     */
    public Optional<SLAInstance> getSLAStatus(UUID assignmentId) {
        return slaInstanceEngine.getSLAStatus(assignmentId);
    }

    @Override
    public void pauseSLA(UUID assignmentId) {
        log.info("[SLAService] Pausing SLA for assignment={}", assignmentId);
        slaInstanceEngine.pauseSLA(assignmentId);
    }

    @Override
    public void resumeSLA(UUID assignmentId) {
        log.info("[SLAService] Resuming SLA for assignment={}", assignmentId);
        slaInstanceEngine.resumeSLA(assignmentId);
    }

    @Override
    @Scheduled(fixedDelayString = "${bpm.sla.check-interval-ms:60000}")
    public void checkAndEscalate() {
        log.debug("[SLAService] Running scheduled SLA check and escalation");
        slaInstanceEngine.checkAndEscalate();
    }

    // ── Domain Event Listeners ─────────────────────────────────

    @Async
    @EventListener
    public void onCaseAssigned(CaseEvent.CaseAssigned event) {
        log.info("[SLAService] Case assigned: caseId={}, assignee={}, queue={}",
                event.caseId(), event.assigneeId(), event.queueId());
    }

    @Async
    @EventListener
    public void onCaseResolved(CaseEvent.CaseResolved event) {
        String caseId = event.caseId();
        log.info("[SLAService] Case resolved: caseId={}, resolution={}",
                caseId, event.resolution());

        // Stop all active and paused SLA instances
        List<SLAInstance> activeInstances = slaInstanceRepository.findByStatus(SLAStatus.ACTIVE);
        List<SLAInstance> pausedInstances = slaInstanceRepository.findByStatus(SLAStatus.PAUSED);

        activeInstances.stream()
                .map(SLAInstance::getAssignmentId)
                .distinct()
                .forEach(assignmentId -> {
                    log.debug("[SLAService] Stopping SLA for assignment={}", assignmentId);
                    slaInstanceEngine.stopSLAMonitoring(assignmentId);
                });

        pausedInstances.stream()
                .map(SLAInstance::getAssignmentId)
                .distinct()
                .forEach(assignmentId -> {
                    log.debug("[SLAService] Stopping paused SLA for assignment={}", assignmentId);
                    slaInstanceEngine.stopSLAMonitoring(assignmentId);
                });
    }
}
