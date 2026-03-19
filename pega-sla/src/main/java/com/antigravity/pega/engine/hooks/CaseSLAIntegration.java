package com.antigravity.pega.engine.hooks;

import com.antigravity.pega.engine.SLAInstanceEngine;
import com.antigravity.pega.engine.event.CaseEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

/**
 * CaseSLAIntegration — tích hợp SLA Engine với Case lifecycle.
 * Task 10.8: tự động pause/resume SLA khi Case chuyển sang/từ Pending.
 *
 * <ul>
 *   <li>Case → Pending (toStage = "Pending"): pause SLA timer</li>
 *   <li>Case ← Pending (fromStage = "Pending"): resume SLA timer</li>
 *   <li>Case Resolved/Withdrawn: stop SLA monitoring và ghi nhận MET/BREACHED</li>
 * </ul>
 */
@Component
public class CaseSLAIntegration {

    private static final Logger log = LoggerFactory.getLogger(CaseSLAIntegration.class);

    private final SLAInstanceEngine slaInstanceEngine;

    public CaseSLAIntegration(SLAInstanceEngine slaInstanceEngine) {
        this.slaInstanceEngine = slaInstanceEngine;
    }

    /**
     * Lắng nghe CaseAdvanced event.
     * - Nếu toStage = "Pending" → pause SLA
     * - Nếu fromStage = "Pending" → resume SLA
     */
    @Async
    @EventListener
    public void onCaseAdvanced(CaseEvent.CaseAdvanced event) {
        String caseId = event.caseId();
        String fromStage = event.fromStage();
        String toStage = event.toStage();

        if ("Pending".equalsIgnoreCase(toStage)) {
            log.info("[SLA-INTEGRATION] Case {} → Pending, pausing SLA", caseId);
            try {
                slaInstanceEngine.pauseSLA(caseId);
            } catch (Exception e) {
                log.warn("[SLA-INTEGRATION] Failed to pause SLA for case {}: {}", caseId, e.getMessage());
            }
        } else if ("Pending".equalsIgnoreCase(fromStage)) {
            log.info("[SLA-INTEGRATION] Case {} ← Pending (→ {}), resuming SLA", caseId, toStage);
            try {
                slaInstanceEngine.resumeSLA(caseId);
            } catch (Exception e) {
                log.warn("[SLA-INTEGRATION] Failed to resume SLA for case {}: {}", caseId, e.getMessage());
            }
        }
    }

    /**
     * Lắng nghe CaseResolved event → stop SLA monitoring.
     * SLAInstanceEngine.stopSLAMonitoring() sẽ ghi nhận MET hoặc BREACHED.
     */
    @Async
    @EventListener
    public void onCaseResolved(CaseEvent.CaseResolved event) {
        String caseId = event.caseId();
        log.info("[SLA-INTEGRATION] Case {} resolved, stopping SLA monitoring", caseId);
        try {
            slaInstanceEngine.stopSLAMonitoring(caseId);
        } catch (Exception e) {
            log.warn("[SLA-INTEGRATION] Failed to stop SLA for case {}: {}", caseId, e.getMessage());
        }
    }

    /**
     * Lắng nghe CaseWithdrawn event → stop SLA monitoring.
     */
    @Async
    @EventListener
    public void onCaseWithdrawn(CaseEvent.CaseWithdrawn event) {
        String caseId = event.caseId();
        log.info("[SLA-INTEGRATION] Case {} withdrawn, stopping SLA monitoring", caseId);
        try {
            slaInstanceEngine.stopSLAMonitoring(caseId);
        } catch (Exception e) {
            log.warn("[SLA-INTEGRATION] Failed to stop SLA for case {}: {}", caseId, e.getMessage());
        }
    }
}
