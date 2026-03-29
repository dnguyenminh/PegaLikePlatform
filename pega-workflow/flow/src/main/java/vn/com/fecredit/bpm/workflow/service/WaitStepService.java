package vn.com.fecredit.bpm.workflow.service;

import vn.com.fecredit.bpm.workflow.domain.workflow.FlowInstance;
import vn.com.fecredit.bpm.workflow.domain.workflow.WaitStepDefinition;
import vn.com.fecredit.bpm.workflow.engine.WorkflowEngine;
import vn.com.fecredit.bpm.core.engine.event.CaseEvent;
import vn.com.fecredit.bpm.workflow.repository.FlowInstanceRepository;
import vn.com.fecredit.bpm.workflow.repository.WaitStepRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Lazy;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Service to manage Wait Step suspension and resumption logic.
 * Refactored for SRP — encapsulating wait-state transitions.
 */
@Service
public class WaitStepService {

    private static final Logger log = LoggerFactory.getLogger(WaitStepService.class);

    private final FlowInstanceRepository flowInstanceRepository;
    private final WaitStepRepository waitStepRepository;
    private final WorkflowEngine workflowEngine;

    public WaitStepService(FlowInstanceRepository flowInstanceRepository,
                           WaitStepRepository waitStepRepository,
                           @Lazy WorkflowEngine workflowEngine) {
        this.flowInstanceRepository = flowInstanceRepository;
        this.waitStepRepository = waitStepRepository;
        this.workflowEngine = workflowEngine;
    }

    /**
     * Initiates the wait state for a flow instance based on its current shape.
     */
    @Transactional
    public void initiateWait(FlowInstance instance, String operatorId) {
        WaitStepDefinition waitDef = waitStepRepository
                .findByFlowNameAndShapeId(instance.getFlowDefinition().getName(), instance.getCurrentShapeId())
                .orElse(null);

        if (waitDef == null) {
            log.warn("WaitStepDefinition not found for flow {} shape {}", 
                    instance.getFlowDefinition().getName(), instance.getCurrentShapeId());
            return;
        }

        instance.setWaiting(true);
        instance.setWaitType(waitDef.getWaitType());

        if ("TIMER".equals(waitDef.getWaitType())) {
            long duration = waitDef.getDurationSeconds();
            instance.setWaitUntil(LocalDateTime.now().plusSeconds(duration));
            flowInstanceRepository.save(instance);
            log.info("Flow {} waiting on timer for {}s", instance.getId(), duration);

            // Timer logic runs in background
            Thread.startVirtualThread(() -> {
                try {
                    Thread.sleep(duration * 1000);
                    workflowEngine.advanceFlow(instance.getId(), "TimerExpired", "system");
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    log.error("Wait timer interrupted for flow {}: {}", instance.getId(), e.getMessage());
                }
            });
        } else {
            instance.setWaitCondition(waitDef.getDependentStatus());
            flowInstanceRepository.save(instance);
            log.info("Flow {} waiting on case dependency: {}", instance.getId(), waitDef.getDependentStatus());
        }
    }

    /**
     * Listen for case status changes (e.g., Resolved) to resume dependent flows.
     */
    @Async
    @EventListener
    public void onCaseEvent(CaseEvent event) {
        if (event instanceof CaseEvent.CaseResolved resolved) {
            String caseId = resolved.caseId();
            log.info("Case {} resolved. Checking for dependent wait steps..", caseId);

            List<FlowInstance> waitingFlows = flowInstanceRepository.findByCaseIdAndIsWaitingTrue(caseId);

            for (FlowInstance instance : waitingFlows) {
                if ("CASE_DEPENDENCY".equals(instance.getWaitType())) {
                    String requiredStatus = instance.getWaitCondition();
                    String actualStatus = resolved.resolution();
                    
                    if (requiredStatus == null || requiredStatus.equalsIgnoreCase(actualStatus)) {
                        log.info("Resuming flow instance {} (case dependency met: status={})", 
                            instance.getId(), actualStatus);
                        workflowEngine.advanceFlow(instance.getId(), "Resumed", "system");
                    }
                }
            }
        }
    }
}
