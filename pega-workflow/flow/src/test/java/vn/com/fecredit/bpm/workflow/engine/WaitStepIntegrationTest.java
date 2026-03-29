package vn.com.fecredit.bpm.workflow.engine;

import vn.com.fecredit.bpm.workflow.domain.workflow.*;
import vn.com.fecredit.bpm.workflow.repository.*;
import vn.com.fecredit.bpm.core.engine.event.CaseEvent;
import vn.com.fecredit.bpm.core.engine.event.BpmEventBus;
import vn.com.fecredit.bpm.core.engine.event.BpmEvent;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.TimeUnit;

import static org.assertj.core.api.Assertions.assertThat;
import static org.awaitility.Awaitility.await;

@SpringBootTest
@org.junit.jupiter.api.condition.EnabledIfSystemProperty(named = "spring.profiles.active", matches = ".*integration.*")
class WaitStepIntegrationTest {

    @Autowired
    private WorkflowEngine workflowEngine;

    @Autowired
    private FlowDefinitionRepository flowDefRepository;

    @Autowired
    private FlowInstanceRepository flowInstanceRepository;

    @Autowired
    private WaitStepRepository waitStepRepository;

    @Autowired
    private BpmEventBus eventBus;

    private FlowDefinition testFlow;

    @BeforeEach
    void setup() {
        testFlow = flowDefRepository.save(FlowDefinition.builder()
                .name("TestWaitFlow")
                .rulesetName("Pega-Test")
                .rulesetVersion("01-01-01")
                .shapesJson("[]")
                .connectorsJson("[]")
                .build());
    }

    @Test
    void shouldResumeAfterTimer() throws Exception {
        // 1. Define a 1-second wait step
        waitStepRepository.save(WaitStepDefinition.builder()
                .flowName("TestWaitFlow")
                .shapeId("wait_timer_1")
                .waitType("TIMER")
                .durationSeconds(1L)
                .ruleset("Pega-Test")
                .version("01-01-01")
                .build());

        // 2. Start flow at the wait shape
        FlowInstance instance = FlowInstance.builder()
                .flowDefinition(testFlow)
                .caseId("C-101")
                .currentShapeId("wait_timer_1")
                .status("Active")
                .build();
        FlowInstance saved = flowInstanceRepository.save(instance);

        // 3. Manually trigger processing via processFlow (to simulate arrival)
        workflowEngine.processFlow(saved.getId(), "admin"); 
        
        // wait until it's marked as waiting
        await().atMost(5, TimeUnit.SECONDS).untilAsserted(() -> {
            FlowInstance current = flowInstanceRepository.findById(saved.getId()).orElseThrow();
            assertThat(current.isWaiting()).isTrue();
        });

        // 4. Wait for resumption
        await().atMost(10, TimeUnit.SECONDS).untilAsserted(() -> {
            FlowInstance current = flowInstanceRepository.findById(saved.getId()).orElseThrow();
            assertThat(current.isWaiting()).isFalse();
        });
    }

    @Test
    void shouldResumeAfterCaseResolution() {
        // 1. Define case dependency wait step
        waitStepRepository.save(WaitStepDefinition.builder()
                .flowName("TestWaitFlow")
                .shapeId("wait_case_1")
                .waitType("CASE_DEPENDENCY")
                .dependentStatus("Resolved-Completed")
                .ruleset("Pega-Test")
                .version("01-01-01")
                .build());

        // 2. Start flow at the wait shape
        FlowInstance instance = FlowInstance.builder()
                .flowDefinition(testFlow)
                .caseId("CHILD-1")
                .currentShapeId("wait_case_1")
                .status("Active")
                .build();
        FlowInstance saved = flowInstanceRepository.save(instance);

        // Trigger wait logic by manually marking and calling advance
        saved.setWaiting(true);
        saved.setWaitType("CASE_DEPENDENCY");
        flowInstanceRepository.save(saved);

        // 3. Trigger Case Event
        eventBus.publish(new CaseEvent.CaseResolved(
                BpmEvent.generateEventId(), "case.resolved", Instant.now(),
                "CHILD-1", "admin", Map.of(), "CHILD-1", "Completed", "admin"));

        // 4. Verify resumption
        await().atMost(5, TimeUnit.SECONDS).untilAsserted(() -> {
            FlowInstance current = flowInstanceRepository.findById(saved.getId()).orElseThrow();
            assertThat(current.isWaiting()).isFalse();
        });
    }

    @Test
    void shouldNotResumeIfStatusDoesNotMatch() {
        // 1. Define case dependency wait step looking for "Resolved-Completed"
        waitStepRepository.save(WaitStepDefinition.builder()
                .flowName("TestWaitFlow")
                .shapeId("wait_case_status_mismatch")
                .waitType("CASE_DEPENDENCY")
                .dependentStatus("Resolved-Completed")
                .ruleset("Pega-Test")
                .version("01-01-01")
                .build());

        // 2. Start flow at the wait shape
        FlowInstance instance = FlowInstance.builder()
                .flowDefinition(testFlow)
                .caseId("CHILD-2")
                .currentShapeId("wait_case_status_mismatch")
                .waitType("CASE_DEPENDENCY")
                .waitCondition("Resolved-Completed")
                .isWaiting(true)
                .status("Active")
                .build();
        FlowInstance saved = flowInstanceRepository.save(instance);

        // 3. Trigger Case Event with DIFFERENT status "Resolved-Rejected"
        eventBus.publish(new CaseEvent.CaseResolved(
                BpmEvent.generateEventId(), "case.resolved", Instant.now(),
                "CHILD-2", "admin", Map.of(), "CHILD-2", "Resolved-Rejected", "admin"));

        // 4. Verify it's STILL waiting after a short delay
        try { Thread.sleep(2000); } catch (InterruptedException e) {}
        
        FlowInstance current = flowInstanceRepository.findById(saved.getId()).orElseThrow();
        assertThat(current.isWaiting()).isTrue();
        
        // 5. Now trigger with CORRECT status
        eventBus.publish(new CaseEvent.CaseResolved(
                BpmEvent.generateEventId(), "case.resolved", Instant.now(),
                "CHILD-2", "admin", Map.of(), "CHILD-2", "Resolved-Completed", "admin"));
        
        // 6. Verify resumption
        await().atMost(5, TimeUnit.SECONDS).untilAsserted(() -> {
            FlowInstance resumed = flowInstanceRepository.findById(saved.getId()).orElseThrow();
            assertThat(resumed.isWaiting()).isFalse();
        });
    }
}
