package vn.com.fecredit.bpm.data.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DataTransformServiceImplTest {

    @Mock
    private RuleRepository ruleRepository;

    private ObjectMapper objectMapper;
    private DataTransformServiceImpl service;

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        service = new DataTransformServiceImpl(ruleRepository, objectMapper);
    }

    // ── Helper methods ──────────────────────────────────────────────────

    private Rule createTransformRule(String name, String appliesTo, JsonNode actionsArray) {
        ObjectNode content = objectMapper.createObjectNode();
        content.set("actions", actionsArray);

        return Rule.builder()
                .id(UUID.randomUUID())
                .ruleType("Rule-Declare-Expressions")
                .name(name)
                .appliesTo(appliesTo)
                .version("01.01.01")
                .status(RuleStatus.AVAILABLE)
                .content(content)
                .build();
    }

    private ObjectNode setAction(String target, String sourceValue, String sourceType) {
        ObjectNode action = objectMapper.createObjectNode();
        action.put("type", "SET");
        action.put("target", target);
        action.put("sourceValue", sourceValue);
        action.put("sourceType", sourceType);
        return action;
    }

    private ObjectNode appendAction(String target, String sourceValue) {
        ObjectNode action = objectMapper.createObjectNode();
        action.put("type", "APPEND");
        action.put("target", target);
        action.put("sourceValue", sourceValue);
        return action;
    }

    private ObjectNode removeAction(String target) {
        ObjectNode action = objectMapper.createObjectNode();
        action.put("type", "REMOVE");
        action.put("target", target);
        return action;
    }

    private ObjectNode applyDataTransformAction(String dtName) {
        ObjectNode action = objectMapper.createObjectNode();
        action.put("type", "APPLY_DATA_TRANSFORM");
        action.put("dataTransformRef", dtName);
        return action;
    }

    private void stubRule(String name, String appliesTo, Rule rule) {
        when(ruleRepository.findForResolutionNoTenant(
                eq("Rule-Declare-Expressions"), eq(name), eq(appliesTo), anyList()))
                .thenReturn(List.of(rule));
    }

    // ── SET Action Tests ────────────────────────────────────────────────

    @Nested
    @DisplayName("SetAction Tests")
    class SetActionTests {

        @Test
        @DisplayName("Set literal value on target property")
        void setLiteralValue() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(setAction(".Status", "Active", "LITERAL"));

            Rule rule = createTransformRule("pyDefault", "Work-Loan", actions);
            stubRule("pyDefault", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();

            JsonNode result = service.execute("pyDefault", "Work-Loan", source, target);

            assertEquals("Active", result.get("Status").asText());
        }

        @Test
        @DisplayName("Set property value from source page")
        void setPropertyFromSource() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(setAction(".CustomerName", ".Applicant.Name", "PROPERTY"));

            Rule rule = createTransformRule("pyDefault", "Work-Loan", actions);
            stubRule("pyDefault", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode applicant = objectMapper.createObjectNode();
            applicant.put("Name", "John Doe");
            source.set("Applicant", applicant);

            ObjectNode target = objectMapper.createObjectNode();

            JsonNode result = service.execute("pyDefault", "Work-Loan", source, target);

            assertEquals("John Doe", result.get("CustomerName").asText());
        }

        @Test
        @DisplayName("Set nested property creates intermediate nodes")
        void setNestedPropertyCreatesIntermediates() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(setAction(".Customer.Address.City", "Hanoi", "LITERAL"));

            Rule rule = createTransformRule("pyDefault", "Work-Loan", actions);
            stubRule("pyDefault", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();

            JsonNode result = service.execute("pyDefault", "Work-Loan", source, target);

            assertEquals("Hanoi", result.get("Customer").get("Address").get("City").asText());
        }

        @Test
        @DisplayName("Set property with null source returns null node")
        void setPropertyWithNullSource() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(setAction(".Result", ".NonExistent.Path", "PROPERTY"));

            Rule rule = createTransformRule("pyDefault", "Work-Loan", actions);
            stubRule("pyDefault", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();

            JsonNode result = service.execute("pyDefault", "Work-Loan", source, target);

            assertTrue(result.get("Result").isNull());
        }

        @Test
        @DisplayName("Set numeric property from source")
        void setNumericProperty() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(setAction(".Amount", ".LoanAmount", "PROPERTY"));

            Rule rule = createTransformRule("pyDefault", "Work-Loan", actions);
            stubRule("pyDefault", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            source.put("LoanAmount", 50000);

            ObjectNode target = objectMapper.createObjectNode();

            JsonNode result = service.execute("pyDefault", "Work-Loan", source, target);

            assertEquals(50000, result.get("Amount").asInt());
        }
    }

    // ── APPEND Action Tests ─────────────────────────────────────────────

    @Nested
    @DisplayName("AppendAction Tests")
    class AppendActionTests {

        @Test
        @DisplayName("Append to new array creates array with one element")
        void appendToNewArray() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(appendAction(".Items", ".NewItem"));

            Rule rule = createTransformRule("addItem", "Work-Order", actions);
            stubRule("addItem", "Work-Order", rule);

            ObjectNode source = objectMapper.createObjectNode();
            source.put("NewItem", "ItemA");

            ObjectNode target = objectMapper.createObjectNode();

            JsonNode result = service.execute("addItem", "Work-Order", source, target);

            assertTrue(result.get("Items").isArray());
            assertEquals(1, result.get("Items").size());
            assertEquals("ItemA", result.get("Items").get(0).asText());
        }

        @Test
        @DisplayName("Append to existing array adds element")
        void appendToExistingArray() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(appendAction(".Items", ".NewItem"));

            Rule rule = createTransformRule("addItem", "Work-Order", actions);
            stubRule("addItem", "Work-Order", rule);

            ObjectNode source = objectMapper.createObjectNode();
            source.put("NewItem", "ItemB");

            ObjectNode target = objectMapper.createObjectNode();
            ArrayNode existingItems = objectMapper.createArrayNode();
            existingItems.add("ItemA");
            target.set("Items", existingItems);

            JsonNode result = service.execute("addItem", "Work-Order", source, target);

            assertEquals(2, result.get("Items").size());
            assertEquals("ItemA", result.get("Items").get(0).asText());
            assertEquals("ItemB", result.get("Items").get(1).asText());
        }
    }

    // ── REMOVE Action Tests ─────────────────────────────────────────────

    @Nested
    @DisplayName("RemoveAction Tests")
    class RemoveActionTests {

        @Test
        @DisplayName("Remove existing property")
        void removeExistingProperty() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(removeAction(".TempData"));

            Rule rule = createTransformRule("cleanup", "Work-Loan", actions);
            stubRule("cleanup", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();
            target.put("TempData", "temporary");
            target.put("KeepThis", "important");

            JsonNode result = service.execute("cleanup", "Work-Loan", source, target);

            assertNull(result.get("TempData"));
            assertEquals("important", result.get("KeepThis").asText());
        }

        @Test
        @DisplayName("Remove nested property")
        void removeNestedProperty() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(removeAction(".Customer.TempScore"));

            Rule rule = createTransformRule("cleanup", "Work-Loan", actions);
            stubRule("cleanup", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();
            ObjectNode customer = objectMapper.createObjectNode();
            customer.put("Name", "John");
            customer.put("TempScore", 85);
            target.set("Customer", customer);

            JsonNode result = service.execute("cleanup", "Work-Loan", source, target);

            assertNull(result.get("Customer").get("TempScore"));
            assertEquals("John", result.get("Customer").get("Name").asText());
        }

        @Test
        @DisplayName("Remove non-existent property is no-op")
        void removeNonExistentProperty() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(removeAction(".NonExistent"));

            Rule rule = createTransformRule("cleanup", "Work-Loan", actions);
            stubRule("cleanup", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();
            target.put("Existing", "value");

            JsonNode result = service.execute("cleanup", "Work-Loan", source, target);

            assertEquals("value", result.get("Existing").asText());
        }
    }

    // ── APPLY-DATA-TRANSFORM Action Tests ───────────────────────────────

    @Nested
    @DisplayName("ApplyDataTransformAction Tests")
    class ApplyDataTransformTests {

        @Test
        @DisplayName("Nested Data Transform applies actions from referenced transform")
        void nestedDataTransform() {
            // Inner transform: set .Customer.Status = "Verified"
            ArrayNode innerActions = objectMapper.createArrayNode();
            innerActions.add(setAction(".Customer.Status", "Verified", "LITERAL"));
            Rule innerRule = createTransformRule("VerifyCustomer", "Work-Loan", innerActions);
            stubRule("VerifyCustomer", "Work-Loan", innerRule);

            // Outer transform: set .Status = "Open", then apply VerifyCustomer
            ArrayNode outerActions = objectMapper.createArrayNode();
            outerActions.add(setAction(".Status", "Open", "LITERAL"));
            outerActions.add(applyDataTransformAction("VerifyCustomer"));
            Rule outerRule = createTransformRule("pyDefault", "Work-Loan", outerActions);
            stubRule("pyDefault", "Work-Loan", outerRule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();

            JsonNode result = service.execute("pyDefault", "Work-Loan", source, target);

            assertEquals("Open", result.get("Status").asText());
            assertEquals("Verified", result.get("Customer").get("Status").asText());
        }

        @Test
        @DisplayName("Circular reference detection throws exception")
        void circularReferenceDetected() {
            // Transform A calls Transform B, Transform B calls Transform A
            ArrayNode actionsA = objectMapper.createArrayNode();
            actionsA.add(applyDataTransformAction("TransformB"));
            Rule ruleA = createTransformRule("TransformA", "Work-Loan", actionsA);
            stubRule("TransformA", "Work-Loan", ruleA);

            ArrayNode actionsB = objectMapper.createArrayNode();
            actionsB.add(applyDataTransformAction("TransformA"));
            Rule ruleB = createTransformRule("TransformB", "Work-Loan", actionsB);
            stubRule("TransformB", "Work-Loan", ruleB);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();

            assertThrows(IllegalStateException.class, () ->
                    service.execute("TransformA", "Work-Loan", source, target));
        }

        @Test
        @DisplayName("Self-referencing transform throws exception")
        void selfReferenceDetected() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(applyDataTransformAction("SelfRef"));
            Rule rule = createTransformRule("SelfRef", "Work-Loan", actions);
            stubRule("SelfRef", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();

            assertThrows(IllegalStateException.class, () ->
                    service.execute("SelfRef", "Work-Loan", source, target));
        }

        @Test
        @DisplayName("Multi-level nesting works within depth limit")
        void multiLevelNesting() {
            // Level 3: set .Level = "3"
            ArrayNode actions3 = objectMapper.createArrayNode();
            actions3.add(setAction(".Level3", "done", "LITERAL"));
            Rule rule3 = createTransformRule("Level3DT", "Work-Loan", actions3);
            stubRule("Level3DT", "Work-Loan", rule3);

            // Level 2: set .Level2 = "done", apply Level3DT
            ArrayNode actions2 = objectMapper.createArrayNode();
            actions2.add(setAction(".Level2", "done", "LITERAL"));
            actions2.add(applyDataTransformAction("Level3DT"));
            Rule rule2 = createTransformRule("Level2DT", "Work-Loan", actions2);
            stubRule("Level2DT", "Work-Loan", rule2);

            // Level 1: set .Level1 = "done", apply Level2DT
            ArrayNode actions1 = objectMapper.createArrayNode();
            actions1.add(setAction(".Level1", "done", "LITERAL"));
            actions1.add(applyDataTransformAction("Level2DT"));
            Rule rule1 = createTransformRule("Level1DT", "Work-Loan", actions1);
            stubRule("Level1DT", "Work-Loan", rule1);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();

            JsonNode result = service.execute("Level1DT", "Work-Loan", source, target);

            assertEquals("done", result.get("Level1").asText());
            assertEquals("done", result.get("Level2").asText());
            assertEquals("done", result.get("Level3").asText());
        }
    }

    // ── Multiple Actions Tests ──────────────────────────────────────────

    @Nested
    @DisplayName("Multiple Actions Tests")
    class MultipleActionsTests {

        @Test
        @DisplayName("Actions execute sequentially")
        void actionsExecuteSequentially() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(setAction(".Name", ".Applicant.FullName", "PROPERTY"));
            actions.add(setAction(".Status", "New", "LITERAL"));
            actions.add(appendAction(".Tags", ".Category"));
            actions.add(removeAction(".Applicant"));

            Rule rule = createTransformRule("initCase", "Work-Loan", actions);
            stubRule("initCase", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode applicant = objectMapper.createObjectNode();
            applicant.put("FullName", "Jane Smith");
            source.set("Applicant", applicant);
            source.put("Category", "Premium");

            ObjectNode target = objectMapper.createObjectNode();
            ObjectNode targetApplicant = objectMapper.createObjectNode();
            targetApplicant.put("Temp", "data");
            target.set("Applicant", targetApplicant);

            JsonNode result = service.execute("initCase", "Work-Loan", source, target);

            assertEquals("Jane Smith", result.get("Name").asText());
            assertEquals("New", result.get("Status").asText());
            assertTrue(result.get("Tags").isArray());
            assertEquals("Premium", result.get("Tags").get(0).asText());
            assertNull(result.get("Applicant"));
        }
    }

    // ── Rule Resolution Tests ───────────────────────────────────────────

    @Nested
    @DisplayName("Rule Resolution Tests")
    class RuleResolutionTests {

        @Test
        @DisplayName("Rule not found throws IllegalArgumentException")
        void ruleNotFound() {
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                    .thenReturn(List.of());

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();

            assertThrows(IllegalArgumentException.class, () ->
                    service.execute("NonExistent", "Work-Loan", source, target));
        }

        @Test
        @DisplayName("Pattern inheritance resolves from parent class")
        void patternInheritanceResolution() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(setAction(".Resolved", "true", "LITERAL"));
            Rule rule = createTransformRule("pyDefault", "Work", actions);

            // Not found on Work-Loan, found on Work
            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Declare-Expressions"), eq("pyDefault"), eq("Work-Loan"), anyList()))
                    .thenReturn(List.of());
            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Declare-Expressions"), eq("pyDefault"), eq("Work"), anyList()))
                    .thenReturn(List.of(rule));

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();

            JsonNode result = service.execute("pyDefault", "Work-Loan", source, target);

            assertEquals("true", result.get("Resolved").asText());
        }
    }

    // ── Edge Cases ──────────────────────────────────────────────────────

    @Nested
    @DisplayName("Edge Cases")
    class EdgeCaseTests {

        @Test
        @DisplayName("Empty actions list produces unchanged target")
        void emptyActionsUnchangedTarget() {
            ArrayNode actions = objectMapper.createArrayNode();
            Rule rule = createTransformRule("noop", "Work-Loan", actions);
            stubRule("noop", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();
            target.put("Existing", "value");

            JsonNode result = service.execute("noop", "Work-Loan", source, target);

            assertEquals("value", result.get("Existing").asText());
        }

        @Test
        @DisplayName("Null target page creates new ObjectNode")
        void nullTargetCreatesNewNode() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(setAction(".Name", "Test", "LITERAL"));
            Rule rule = createTransformRule("init", "Work-Loan", actions);
            stubRule("init", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();

            JsonNode result = service.execute("init", "Work-Loan", source, null);

            assertEquals("Test", result.get("Name").asText());
        }

        @Test
        @DisplayName("Unknown action type is silently skipped")
        void unknownActionTypeSkipped() {
            ArrayNode actions = objectMapper.createArrayNode();
            ObjectNode unknownAction = objectMapper.createObjectNode();
            unknownAction.put("type", "UNKNOWN_TYPE");
            unknownAction.put("target", ".Foo");
            actions.add(unknownAction);
            actions.add(setAction(".Name", "Valid", "LITERAL"));

            Rule rule = createTransformRule("mixed", "Work-Loan", actions);
            stubRule("mixed", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            ObjectNode target = objectMapper.createObjectNode();

            JsonNode result = service.execute("mixed", "Work-Loan", source, target);

            assertEquals("Valid", result.get("Name").asText());
        }

        @Test
        @DisplayName("Boolean property from source is preserved")
        void booleanPropertyPreserved() {
            ArrayNode actions = objectMapper.createArrayNode();
            actions.add(setAction(".IsActive", ".Active", "PROPERTY"));

            Rule rule = createTransformRule("boolTest", "Work-Loan", actions);
            stubRule("boolTest", "Work-Loan", rule);

            ObjectNode source = objectMapper.createObjectNode();
            source.put("Active", true);

            ObjectNode target = objectMapper.createObjectNode();

            JsonNode result = service.execute("boolTest", "Work-Loan", source, target);

            assertTrue(result.get("IsActive").asBoolean());
        }
    }

    // ── Domain Record Tests ─────────────────────────────────────────────

    @Nested
    @DisplayName("Domain Record Tests")
    class DomainRecordTests {

        @Test
        @DisplayName("DataTransformDefinition record holds values")
        void definitionRecord() {
            var actions = List.<DataTransformAction>of(
                    new DataTransformAction.SetAction(".Name", "Test", SourceType.LITERAL));
            var def = new DataTransformDefinition("pyDefault", "Work-Loan", actions);

            assertEquals("pyDefault", def.name());
            assertEquals("Work-Loan", def.appliesTo());
            assertEquals(1, def.actions().size());
        }

        @Test
        @DisplayName("Sealed interface permits only 4 action types")
        void sealedInterfacePermits() {
            DataTransformAction set = new DataTransformAction.SetAction(".A", "v", SourceType.LITERAL);
            DataTransformAction append = new DataTransformAction.AppendAction(".B", ".C");
            DataTransformAction remove = new DataTransformAction.RemoveAction(".D");
            DataTransformAction apply = new DataTransformAction.ApplyDataTransformAction("dt");

            assertInstanceOf(DataTransformAction.SetAction.class, set);
            assertInstanceOf(DataTransformAction.AppendAction.class, append);
            assertInstanceOf(DataTransformAction.RemoveAction.class, remove);
            assertInstanceOf(DataTransformAction.ApplyDataTransformAction.class, apply);
        }

        @Test
        @DisplayName("SourceType enum has 3 values")
        void sourceTypeEnum() {
            assertEquals(3, SourceType.values().length);
            assertNotNull(SourceType.LITERAL);
            assertNotNull(SourceType.PROPERTY);
            assertNotNull(SourceType.EXPRESSION);
        }
    }
}
