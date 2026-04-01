package vn.com.fecredit.bpm.workflow.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.context.ApplicationEventPublisher;
import vn.com.fecredit.bpm.workflow.domain.ActivityDefinition;
import vn.com.fecredit.bpm.workflow.domain.ActivityDefinition.ActivityMethod;
import vn.com.fecredit.bpm.workflow.domain.ActivityDefinition.ActivityStep;
import vn.com.fecredit.bpm.workflow.domain.ActivityExecutionContext;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;

/**
 * Unit tests for ActivityExecutionService — validates step-by-step execution,
 * method dispatch, when-conditions, jump-to, and nested activities.
 */
class ActivityExecutionServiceTest {

    private ActivityExecutionService service;
    private ObjectMapper objectMapper;

    @Mock private ApplicationEventPublisher eventPublisher;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        objectMapper = new ObjectMapper();
        service = new ActivityExecutionService(eventPublisher, objectMapper, null);
    }

    @Test
    @DisplayName("PropertySet should set value in case data")
    void propertySet_setsValueInCaseData() {
        ActivityDefinition def = new ActivityDefinition(
                "SetName", "Work-Test",
                List.of(new ActivityStep(1, new ActivityMethod.PropertySet(".Customer.Name", "John"), null, null, "Set name")),
                null, null);
        service.registerActivity(def);

        ObjectNode caseData = objectMapper.createObjectNode();
        var result = service.execute("SetName", "C-1", "admin", caseData, null);

        assertTrue(result.success());
        assertEquals("John", result.caseData().at("/Customer/Name").asText());
    }

    @Test
    @DisplayName("Multiple steps execute sequentially")
    void multipleSteps_executeSequentially() {
        ActivityDefinition def = new ActivityDefinition(
                "MultiStep", "Work-Test",
                List.of(
                        new ActivityStep(1, new ActivityMethod.PropertySet(".Status", "Open"), null, null, "Set status"),
                        new ActivityStep(2, new ActivityMethod.PropertySet(".Priority", "High"), null, null, "Set priority"),
                        new ActivityStep(3, new ActivityMethod.Log("Done", "INFO"), null, null, "Log")
                ),
                null, null);
        service.registerActivity(def);

        ObjectNode caseData = objectMapper.createObjectNode();
        var result = service.execute("MultiStep", "C-1", "admin", caseData, null);

        assertTrue(result.success());
        assertEquals("Open", result.caseData().get("Status").asText());
        assertEquals("High", result.caseData().get("Priority").asText());
    }

    @Test
    @DisplayName("When-condition false should skip step")
    void whenConditionFalse_skipsStep() {
        ActivityDefinition def = new ActivityDefinition(
                "ConditionalStep", "Work-Test",
                List.of(
                        new ActivityStep(1, new ActivityMethod.PropertySet(".Status", "Open"), null, null, "Set status"),
                        new ActivityStep(2, new ActivityMethod.PropertySet(".Skipped", "yes"),
                                ".NonExistent", null, "Should be skipped"),
                        new ActivityStep(3, new ActivityMethod.PropertySet(".Final", "done"), null, null, "Final")
                ),
                null, null);
        service.registerActivity(def);

        ObjectNode caseData = objectMapper.createObjectNode();
        var result = service.execute("ConditionalStep", "C-1", "admin", caseData, null);

        assertTrue(result.success());
        assertEquals("Open", result.caseData().get("Status").asText());
        assertNull(result.caseData().get("Skipped"), "Skipped step should not set property");
        assertEquals("done", result.caseData().get("Final").asText());
    }

    @Test
    @DisplayName("PageNew creates local page, PageRemove removes it")
    void pageNewAndRemove() {
        ActivityDefinition def = new ActivityDefinition(
                "PageOps", "Work-Test",
                List.of(
                        new ActivityStep(1, new ActivityMethod.PageNew("TempPage", "Data-Temp"), null, null, "Create page"),
                        new ActivityStep(2, new ActivityMethod.PropertySet(".Result", "ok"), null, null, "Set result"),
                        new ActivityStep(3, new ActivityMethod.PageRemove("TempPage"), null, null, "Remove page")
                ),
                null, null);
        service.registerActivity(def);

        ObjectNode caseData = objectMapper.createObjectNode();
        var result = service.execute("PageOps", "C-1", "admin", caseData, null);

        assertTrue(result.success());
    }

    @Test
    @DisplayName("Nested CallActivity executes child activity")
    void callActivity_executesNestedActivity() {
        ActivityDefinition child = new ActivityDefinition(
                "ChildActivity", "Work-Test",
                List.of(new ActivityStep(1, new ActivityMethod.PropertySet(".ChildResult", "from-child"), null, null, "Child step")),
                null, null);
        ActivityDefinition parent = new ActivityDefinition(
                "ParentActivity", "Work-Test",
                List.of(
                        new ActivityStep(1, new ActivityMethod.PropertySet(".ParentResult", "from-parent"), null, null, "Parent step"),
                        new ActivityStep(2, new ActivityMethod.CallActivity("ChildActivity", null), null, null, "Call child")
                ),
                null, null);
        service.registerActivity(child);
        service.registerActivity(parent);

        ObjectNode caseData = objectMapper.createObjectNode();
        var result = service.execute("ParentActivity", "C-1", "admin", caseData, null);

        assertTrue(result.success());
        assertEquals("from-parent", result.caseData().get("ParentResult").asText());
        assertEquals("from-child", result.caseData().get("ChildResult").asText());
    }

    @Test
    @DisplayName("PublishEvent method publishes ActivityEvent")
    void publishEvent_publishesEvent() {
        ActivityDefinition def = new ActivityDefinition(
                "EventActivity", "Work-Test",
                List.of(new ActivityStep(1, new ActivityMethod.PublishEvent("custom.event",
                        Map.of("key", "value")), null, null, "Publish")),
                null, null);
        service.registerActivity(def);

        ObjectNode caseData = objectMapper.createObjectNode();
        var result = service.execute("EventActivity", "C-1", "admin", caseData, null);

        assertTrue(result.success());
        verify(eventPublisher).publishEvent(any(ActivityExecutionService.ActivityEvent.class));
    }

    @Test
    @DisplayName("Unknown activity throws IllegalArgumentException")
    void unknownActivity_throws() {
        ObjectNode caseData = objectMapper.createObjectNode();
        assertThrows(IllegalArgumentException.class,
                () -> service.execute("NonExistent", "C-1", "admin", caseData, null));
    }

    @Test
    @DisplayName("Parameter resolution from @param prefix")
    void parameterResolution() {
        ActivityDefinition def = new ActivityDefinition(
                "ParamActivity", "Work-Test",
                List.of(new ActivityStep(1, new ActivityMethod.PropertySet(".Name", "@param.inputName"),
                        null, null, "Set from param")),
                null, Map.of("inputName", "default"));
        service.registerActivity(def);

        ObjectNode caseData = objectMapper.createObjectNode();
        var result = service.execute("ParamActivity", "C-1", "admin", caseData,
                Map.of("inputName", "TestValue"));

        assertTrue(result.success());
        assertEquals("TestValue", result.caseData().get("Name").asText());
    }
}
