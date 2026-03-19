package com.antigravity.pega.service;

import com.antigravity.pega.domain.workflow.FlowInstance;
import com.antigravity.pega.engine.WorkflowEngine;
import com.antigravity.pega.engine.event.CaseEvent;
import com.antigravity.pega.repository.FlowInstanceRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service to manage Wait Step resumption logic.
 * Listens for system events to wake up suspended flows.
 */
@Service
public class WaitStepService {

    private static final Logger log = LoggerFactory.getLogger(WaitStepService.class);

    private final FlowInstanceRepository flowInstanceRepository;
    private final WorkflowEngine workflowEngine;

    public WaitStepService(FlowInstanceRepository flowInstanceRepository,
                           WorkflowEngine workflowEngine) {
        this.flowInstanceRepository = flowInstanceRepository;
        this.workflowEngine = workflowEngine;
    }

    /**
     * Listen for case status changes (e.g., Resolved) to resume dependent flows.
     */
    @Async
    @EventListener
    public void onCaseEvent(CaseEvent event) {
        if (event instanceof CaseEvent.CaseResolved resolved) {
            String caseId = resolved.caseId();
            log.info("Case {} resolved. Checking for dependent wait steps...", caseId);

            // Find flows waiting for this case type/status
            // In a real Pega implementation, we'd query by waitCondition
            // For now, we find all flows waiting for CASE_DEPENDENCY on this specific caseId
            List<FlowInstance> waitingFlows = flowInstanceRepository.findByCaseIdAndIsWaitingTrue(caseId);

            for (FlowInstance instance : waitingFlows) {
                if ("CASE_DEPENDENCY".equals(instance.getWaitType())) {
                    // Check if the status matches the wait condition
                    String requiredStatus = instance.getWaitCondition();
                    String actualStatus = resolved.resolution();
                    
                    if (requiredStatus == null || requiredStatus.equalsIgnoreCase(actualStatus)) {
                        log.info("Resuming flow instance {} (case dependency met: status={})", 
                            instance.getId(), actualStatus);
                        Thread.startVirtualThread(() -> workflowEngine.advanceFlow(instance.getId(), "Resumed", "system"));
                    } else {
                        log.info("Flow instance {} waiting for status {}, but case {} is now {}. Staying suspended.",
                            instance.getId(), requiredStatus, caseId, actualStatus);
                    }
                }
            }
        }
    }
}
