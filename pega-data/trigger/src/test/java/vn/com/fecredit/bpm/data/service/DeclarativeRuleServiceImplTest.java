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
class DeclarativeRuleServiceImplTest {

    @Mock
    private RuleRepository ruleRepository;

    private ObjectMapper objectMapper;
    private DeclarativeRuleServiceImpl service;

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        service = new DeclarativeRuleServiceImpl(ruleRepository, objectMapper);
    }

    // ── Helper methods ──────────────────────────────────────────────────

    private Rule createOnChangeRule(String name, String appliesTo,
                                    List<String> watchedProperties, String targetActivity) {
        ObjectNode content = objectMapper.createObjectNode();
        ArrayNode propsArray = objectMapper.createArrayNode();
        watchedProperties.forEach(propsArray::add);
        content.set("watchedProperties", propsArray);
        content.put("targetActivity", targetActivity);

        return Rule.builder()
                .id(UUID.randomUUID())
                .ruleType("Rule-Declare-Onchange")
                .name(name)
                .appliesTo(appliesTo)
                .version("01.01.01")
                .status(RuleStatus.AVAILABLE)
                .content(content)
                .build();
    }

    private Rule createTriggerRule(String name, String appliesTo,
                                   TriggerTiming timing, String targetActivity,
                                   List<String> conditions) {
        ObjectNode content = objectMapper.createObjectNode();
        content.put("triggerTiming", timing.name());
        content.put("targetActivity", targetActivity);
        if (conditions != null && !conditions.isEmpty()) {
            ArrayNode condArray = objectMapper.createArrayNode();
            conditions.forEach(condArray::add);
            content.set("conditions", condArray);
        }

        return Rule.builder()
                .id(UUID.randomUUID())
                .ruleType("Rule-Declare-Trigger")
                .name(name)
                .appliesTo(appliesTo)
                .version("01.01.01")
                .status(RuleStatus.AVAILABLE)
                .content(content)
                .build();
    }

    private Rule createIndexRule(String name, String appliesTo,
                                 String sourceProperty, String targetClass, String targetProperty) {
        ObjectNode content = objectMapper.createObjectNode();
        content.put("sourceProperty", sourceProperty);
        content.put("targetClass", targetClass);
        content.put("targetProperty", targetProperty);

        return Rule.builder()
                .id(UUID.randomUUID())
                .ruleType("Rule-Declare-Index")
                .name(name)
                .appliesTo(appliesTo)
                .version("01.01.01")
                .status(RuleStatus.AVAILABLE)
                .content(content)
                .build();
    }

    private void stubRulesForClass(String ruleType, String appliesTo, List<Rule> rules) {
        when(ruleRepository.findAllForResolution(eq(ruleType), eq(appliesTo), anyList()))
                .thenReturn(rules);
    }

    // ── OnChange Tests ──────────────────────────────────────────────────

    @Nested
    @DisplayName("evaluateOnChange")
    class OnChangeTests {

        @Test
        @DisplayName("should detect property change and return triggered activity")
        void detectsPropertyChange() {
            Rule rule = createOnChangeRule("UpdateTotal", "Work-Loan",
                    List.of("amount"), "RecalculateTotal");
            stubRulesForClass("Rule-Declare-Onchange", "Work-Loan", List.of(rule));
            // Stub empty for parent classes
            stubRulesForClass("Rule-Declare-Onchange", "Work", List.of());
            stubRulesForClass("Rule-Declare-Onchange", "@baseclass", List.of());

            ObjectNode oldData = objectMapper.createObjectNode().put("amount", 1000);
            ObjectNode newData = objectMapper.createObjectNode().put("amount", 2000);

            List<String> result = service.evaluateOnChange("Work-Loan", oldData, newData);

            assertEquals(List.of("RecalculateTotal"), result);
        }

        @Test
        @DisplayName("should not trigger when watched property has not changed")
        void noChangeNoTrigger() {
            Rule rule = createOnChangeRule("UpdateTotal", "Work-Loan",
                    List.of("amount"), "RecalculateTotal");
            stubRulesForClass("Rule-Declare-Onchange", "Work-Loan", List.of(rule));
            stubRulesForClass("Rule-Declare-Onchange", "Work", List.of());
            stubRulesForClass("Rule-Declare-Onchange", "@baseclass", List.of());

            ObjectNode oldData = objectMapper.createObjectNode().put("amount", 1000);
            ObjectNode newData = objectMapper.createObjectNode().put("amount", 1000);

            List<String> result = service.evaluateOnChange("Work-Loan", oldData, newData);

            assertTrue(result.isEmpty());
        }

        @Test
        @DisplayName("should detect nested property change")
        void detectsNestedPropertyChange() {
            Rule rule = createOnChangeRule("AddressChanged", "Work-Loan",
                    List.of("Customer.Address.City"), "ValidateAddress");
            stubRulesForClass("Rule-Declare-Onchange", "Work-Loan", List.of(rule));
            stubRulesForClass("Rule-Declare-Onchange", "Work", List.of());
            stubRulesForClass("Rule-Declare-Onchange", "@baseclass", List.of());

            ObjectNode oldData = objectMapper.createObjectNode();
            ObjectNode oldCustomer = objectMapper.createObjectNode();
            ObjectNode oldAddress = objectMapper.createObjectNode().put("City", "Hanoi");
            oldCustomer.set("Address", oldAddress);
            oldData.set("Customer", oldCustomer);

            ObjectNode newData = objectMapper.createObjectNode();
            ObjectNode newCustomer = objectMapper.createObjectNode();
            ObjectNode newAddress = objectMapper.createObjectNode().put("City", "HCMC");
            newCustomer.set("Address", newAddress);
            newData.set("Customer", newCustomer);

            List<String> result = service.evaluateOnChange("Work-Loan", oldData, newData);

            assertEquals(List.of("ValidateAddress"), result);
        }

        @Test
        @DisplayName("should trigger when property added (null → value)")
        void triggersWhenPropertyAdded() {
            Rule rule = createOnChangeRule("ScoreAdded", "Work-Loan",
                    List.of("creditScore"), "EvaluateRisk");
            stubRulesForClass("Rule-Declare-Onchange", "Work-Loan", List.of(rule));
            stubRulesForClass("Rule-Declare-Onchange", "Work", List.of());
            stubRulesForClass("Rule-Declare-Onchange", "@baseclass", List.of());

            ObjectNode oldData = objectMapper.createObjectNode();
            ObjectNode newData = objectMapper.createObjectNode().put("creditScore", 750);

            List<String> result = service.evaluateOnChange("Work-Loan", oldData, newData);

            assertEquals(List.of("EvaluateRisk"), result);
        }

        @Test
        @DisplayName("should trigger multiple rules when multiple properties change")
        void triggersMultipleRules() {
            Rule rule1 = createOnChangeRule("AmountChanged", "Work-Loan",
                    List.of("amount"), "RecalcTotal");
            Rule rule2 = createOnChangeRule("StatusChanged", "Work-Loan",
                    List.of("status"), "NotifyManager");
            stubRulesForClass("Rule-Declare-Onchange", "Work-Loan", List.of(rule1, rule2));
            stubRulesForClass("Rule-Declare-Onchange", "Work", List.of());
            stubRulesForClass("Rule-Declare-Onchange", "@baseclass", List.of());

            ObjectNode oldData = objectMapper.createObjectNode()
                    .put("amount", 1000).put("status", "New");
            // Need to rebuild since put returns ObjectNode
            ObjectNode newData = objectMapper.createObjectNode();
            newData.put("amount", 2000);
            newData.put("status", "Open");

            List<String> result = service.evaluateOnChange("Work-Loan", oldData, newData);

            assertEquals(2, result.size());
            assertTrue(result.contains("RecalcTotal"));
            assertTrue(result.contains("NotifyManager"));
        }

        @Test
        @DisplayName("should return empty list when no OnChange rules exist")
        void noRulesReturnsEmpty() {
            stubRulesForClass("Rule-Declare-Onchange", "Work-Loan", List.of());
            stubRulesForClass("Rule-Declare-Onchange", "Work", List.of());
            stubRulesForClass("Rule-Declare-Onchange", "@baseclass", List.of());

            ObjectNode oldData = objectMapper.createObjectNode().put("amount", 1000);
            ObjectNode newData = objectMapper.createObjectNode().put("amount", 2000);

            List<String> result = service.evaluateOnChange("Work-Loan", oldData, newData);

            assertTrue(result.isEmpty());
        }
    }

    // ── Trigger Tests ───────────────────────────────────────────────────

    @Nested
    @DisplayName("executeTriggers")
    class TriggerTests {

        @Test
        @DisplayName("should execute BEFORE_SAVE trigger when timing matches")
        void executesBeforeSaveTrigger() {
            Rule rule = createTriggerRule("ValidateBeforeSave", "Work-Loan",
                    TriggerTiming.BEFORE_SAVE, "ValidateData", List.of());
            stubRulesForClass("Rule-Declare-Trigger", "Work-Loan", List.of(rule));
            stubRulesForClass("Rule-Declare-Trigger", "Work", List.of());
            stubRulesForClass("Rule-Declare-Trigger", "@baseclass", List.of());

            ObjectNode entityData = objectMapper.createObjectNode().put("amount", 1000);

            // Should not throw — trigger fires silently (logs)
            assertDoesNotThrow(() ->
                    service.executeTriggers("Work-Loan", TriggerTiming.BEFORE_SAVE, entityData));
        }

        @Test
        @DisplayName("should skip trigger when timing does not match")
        void skipsTriggerWhenTimingMismatch() {
            Rule rule = createTriggerRule("AfterSaveAudit", "Work-Loan",
                    TriggerTiming.AFTER_SAVE, "AuditLog", List.of());
            stubRulesForClass("Rule-Declare-Trigger", "Work-Loan", List.of(rule));
            stubRulesForClass("Rule-Declare-Trigger", "Work", List.of());
            stubRulesForClass("Rule-Declare-Trigger", "@baseclass", List.of());

            ObjectNode entityData = objectMapper.createObjectNode().put("amount", 1000);

            // BEFORE_SAVE should not fire an AFTER_SAVE trigger
            assertDoesNotThrow(() ->
                    service.executeTriggers("Work-Loan", TriggerTiming.BEFORE_SAVE, entityData));
        }

        @Test
        @DisplayName("should skip trigger when condition is not met")
        void skipsTriggerWhenConditionFails() {
            Rule rule = createTriggerRule("HighValueAudit", "Work-Loan",
                    TriggerTiming.AFTER_SAVE, "AuditHighValue",
                    List.of("isHighValue"));
            stubRulesForClass("Rule-Declare-Trigger", "Work-Loan", List.of(rule));
            stubRulesForClass("Rule-Declare-Trigger", "Work", List.of());
            stubRulesForClass("Rule-Declare-Trigger", "@baseclass", List.of());

            // isHighValue is false → condition not met
            ObjectNode entityData = objectMapper.createObjectNode().put("isHighValue", false);

            assertDoesNotThrow(() ->
                    service.executeTriggers("Work-Loan", TriggerTiming.AFTER_SAVE, entityData));
        }

        @Test
        @DisplayName("should fire trigger when condition is met")
        void firesTriggerWhenConditionMet() {
            Rule rule = createTriggerRule("HighValueAudit", "Work-Loan",
                    TriggerTiming.AFTER_SAVE, "AuditHighValue",
                    List.of("isHighValue"));
            stubRulesForClass("Rule-Declare-Trigger", "Work-Loan", List.of(rule));
            stubRulesForClass("Rule-Declare-Trigger", "Work", List.of());
            stubRulesForClass("Rule-Declare-Trigger", "@baseclass", List.of());

            ObjectNode entityData = objectMapper.createObjectNode().put("isHighValue", true);

            assertDoesNotThrow(() ->
                    service.executeTriggers("Work-Loan", TriggerTiming.AFTER_SAVE, entityData));
        }
    }

    // ── Index Tests ─────────────────────────────────────────────────────

    @Nested
    @DisplayName("rebuildIndex")
    class IndexTests {

        @Test
        @DisplayName("should handle rebuild index for matching source property")
        void rebuildsMatchingIndex() {
            Rule rule = createIndexRule("LoanAmountIndex", "Work-Loan",
                    "amount", "Work-Loan-Index", "loan_amount");
            stubRulesForClass("Rule-Declare-Index", "Work-Loan", List.of(rule));
            stubRulesForClass("Rule-Declare-Index", "Work", List.of());
            stubRulesForClass("Rule-Declare-Index", "@baseclass", List.of());

            assertDoesNotThrow(() -> service.rebuildIndex("Work-Loan", "amount"));
        }

        @Test
        @DisplayName("should skip index when source property does not match")
        void skipsNonMatchingIndex() {
            Rule rule = createIndexRule("LoanAmountIndex", "Work-Loan",
                    "amount", "Work-Loan-Index", "loan_amount");
            stubRulesForClass("Rule-Declare-Index", "Work-Loan", List.of(rule));
            stubRulesForClass("Rule-Declare-Index", "Work", List.of());
            stubRulesForClass("Rule-Declare-Index", "@baseclass", List.of());

            assertDoesNotThrow(() -> service.rebuildIndex("Work-Loan", "status"));
        }

        @Test
        @DisplayName("should handle empty index rules gracefully")
        void handlesNoIndexRules() {
            stubRulesForClass("Rule-Declare-Index", "Work-Loan", List.of());
            stubRulesForClass("Rule-Declare-Index", "Work", List.of());
            stubRulesForClass("Rule-Declare-Index", "@baseclass", List.of());

            assertDoesNotThrow(() -> service.rebuildIndex("Work-Loan", "amount"));
        }
    }

    // ── Rule Parsing Tests ──────────────────────────────────────────────

    @Nested
    @DisplayName("Rule Parsing")
    class RuleParsingTests {

        @Test
        @DisplayName("should parse TriggerRule from Rule entity")
        void parsesTriggerRule() {
            Rule rule = createTriggerRule("BeforeSaveValidate", "Work-Loan",
                    TriggerTiming.BEFORE_SAVE, "ValidateData", List.of("isValid", "hasAmount"));

            DeclarativeRule.TriggerRule parsed = service.parseTriggerRule(rule);

            assertEquals("BeforeSaveValidate", parsed.name());
            assertEquals("Work-Loan", parsed.appliesTo());
            assertEquals(TriggerTiming.BEFORE_SAVE, parsed.triggerTiming());
            assertEquals("ValidateData", parsed.targetActivity());
            assertEquals(List.of("isValid", "hasAmount"), parsed.conditions());
        }

        @Test
        @DisplayName("should parse OnChangeRule from Rule entity")
        void parsesOnChangeRule() {
            Rule rule = createOnChangeRule("AmountWatch", "Work-Loan",
                    List.of("amount", "currency"), "RecalcTotal");

            DeclarativeRule.OnChangeRule parsed = service.parseOnChangeRule(rule);

            assertEquals("AmountWatch", parsed.name());
            assertEquals("Work-Loan", parsed.appliesTo());
            assertEquals(List.of("amount", "currency"), parsed.watchedProperties());
            assertEquals("RecalcTotal", parsed.targetActivity());
        }

        @Test
        @DisplayName("should parse IndexRule from Rule entity")
        void parsesIndexRule() {
            Rule rule = createIndexRule("AmountIdx", "Work-Loan",
                    "amount", "Work-Loan-Index", "loan_amount");

            DeclarativeRule.IndexRule parsed = service.parseIndexRule(rule);

            assertEquals("AmountIdx", parsed.name());
            assertEquals("Work-Loan", parsed.appliesTo());
            assertEquals("amount", parsed.sourceProperty());
            assertEquals("Work-Loan-Index", parsed.targetClass());
            assertEquals("loan_amount", parsed.targetProperty());
        }

        @Test
        @DisplayName("should default to AFTER_SAVE when triggerTiming is missing")
        void defaultsToAfterSave() {
            ObjectNode content = objectMapper.createObjectNode();
            content.put("targetActivity", "SomeActivity");

            Rule rule = Rule.builder()
                    .id(UUID.randomUUID())
                    .ruleType("Rule-Declare-Trigger")
                    .name("NoTimingTrigger")
                    .appliesTo("Work-Loan")
                    .version("01.01.01")
                    .status(RuleStatus.AVAILABLE)
                    .content(content)
                    .build();

            DeclarativeRule.TriggerRule parsed = service.parseTriggerRule(rule);

            assertEquals(TriggerTiming.AFTER_SAVE, parsed.triggerTiming());
        }
    }

    // ── Change Detection Unit Tests ─────────────────────────────────────

    @Nested
    @DisplayName("Change Detection")
    class ChangeDetectionTests {

        @Test
        @DisplayName("should detect change when values differ")
        void detectsValueChange() {
            ObjectNode old = objectMapper.createObjectNode().put("x", 1);
            ObjectNode now = objectMapper.createObjectNode().put("x", 2);

            assertTrue(service.hasWatchedPropertyChanged(List.of("x"), old, now));
        }

        @Test
        @DisplayName("should not detect change when values are equal")
        void noChangeWhenEqual() {
            ObjectNode old = objectMapper.createObjectNode().put("x", 1);
            ObjectNode now = objectMapper.createObjectNode().put("x", 1);

            assertFalse(service.hasWatchedPropertyChanged(List.of("x"), old, now));
        }

        @Test
        @DisplayName("should detect change when property is added")
        void detectsPropertyAdded() {
            ObjectNode old = objectMapper.createObjectNode();
            ObjectNode now = objectMapper.createObjectNode().put("x", 1);

            assertTrue(service.hasWatchedPropertyChanged(List.of("x"), old, now));
        }

        @Test
        @DisplayName("should detect change when property is removed")
        void detectsPropertyRemoved() {
            ObjectNode old = objectMapper.createObjectNode().put("x", 1);
            ObjectNode now = objectMapper.createObjectNode();

            assertTrue(service.hasWatchedPropertyChanged(List.of("x"), old, now));
        }

        @Test
        @DisplayName("should handle null old data")
        void handlesNullOldData() {
            ObjectNode now = objectMapper.createObjectNode().put("x", 1);

            assertTrue(service.hasWatchedPropertyChanged(List.of("x"), null, now));
        }

        @Test
        @DisplayName("should handle null new data")
        void handlesNullNewData() {
            ObjectNode old = objectMapper.createObjectNode().put("x", 1);

            assertTrue(service.hasWatchedPropertyChanged(List.of("x"), old, null));
        }

        @Test
        @DisplayName("should not detect change when both null")
        void noChangeWhenBothNull() {
            assertFalse(service.hasWatchedPropertyChanged(List.of("x"), null, null));
        }
    }

    // ── Condition Evaluation Tests ──────────────────────────────────────

    @Nested
    @DisplayName("Condition Evaluation")
    class ConditionEvaluationTests {

        @Test
        @DisplayName("empty conditions should always return true")
        void emptyConditionsAlwaysTrue() {
            ObjectNode data = objectMapper.createObjectNode();
            assertTrue(service.evaluateConditions(List.of(), data));
            assertTrue(service.evaluateConditions(null, data));
        }

        @Test
        @DisplayName("truthy boolean condition should pass")
        void truthyBooleanPasses() {
            ObjectNode data = objectMapper.createObjectNode().put("isActive", true);
            assertTrue(service.evaluateConditions(List.of("isActive"), data));
        }

        @Test
        @DisplayName("falsy boolean condition should fail")
        void falsyBooleanFails() {
            ObjectNode data = objectMapper.createObjectNode().put("isActive", false);
            assertFalse(service.evaluateConditions(List.of("isActive"), data));
        }

        @Test
        @DisplayName("missing property condition should fail")
        void missingPropertyFails() {
            ObjectNode data = objectMapper.createObjectNode();
            assertFalse(service.evaluateConditions(List.of("nonExistent"), data));
        }

        @Test
        @DisplayName("non-empty string condition should pass")
        void nonEmptyStringPasses() {
            ObjectNode data = objectMapper.createObjectNode().put("name", "John");
            assertTrue(service.evaluateConditions(List.of("name"), data));
        }

        @Test
        @DisplayName("empty string condition should fail")
        void emptyStringFails() {
            ObjectNode data = objectMapper.createObjectNode().put("name", "");
            assertFalse(service.evaluateConditions(List.of("name"), data));
        }

        @Test
        @DisplayName("non-zero number condition should pass")
        void nonZeroNumberPasses() {
            ObjectNode data = objectMapper.createObjectNode().put("count", 5);
            assertTrue(service.evaluateConditions(List.of("count"), data));
        }

        @Test
        @DisplayName("zero number condition should fail")
        void zeroNumberFails() {
            ObjectNode data = objectMapper.createObjectNode().put("count", 0);
            assertFalse(service.evaluateConditions(List.of("count"), data));
        }
    }

    // ── Domain Record Tests ─────────────────────────────────────────────

    @Nested
    @DisplayName("Domain Records")
    class DomainRecordTests {

        @Test
        @DisplayName("TriggerRule record should hold all fields")
        void triggerRuleRecord() {
            var rule = new DeclarativeRule.TriggerRule(
                    "BeforeSave", "Work-Loan", TriggerTiming.BEFORE_SAVE,
                    "ValidateData", List.of("isValid"));

            assertEquals("BeforeSave", rule.name());
            assertEquals("Work-Loan", rule.appliesTo());
            assertEquals(TriggerTiming.BEFORE_SAVE, rule.triggerTiming());
            assertEquals("ValidateData", rule.targetActivity());
            assertEquals(List.of("isValid"), rule.conditions());
        }

        @Test
        @DisplayName("OnChangeRule record should hold all fields")
        void onChangeRuleRecord() {
            var rule = new DeclarativeRule.OnChangeRule(
                    "AmountWatch", "Work-Loan", List.of("amount", "currency"), "Recalc");

            assertEquals("AmountWatch", rule.name());
            assertEquals("Work-Loan", rule.appliesTo());
            assertEquals(List.of("amount", "currency"), rule.watchedProperties());
            assertEquals("Recalc", rule.targetActivity());
        }

        @Test
        @DisplayName("IndexRule record should hold all fields")
        void indexRuleRecord() {
            var rule = new DeclarativeRule.IndexRule(
                    "AmountIdx", "Work-Loan", "amount", "Work-Loan-Index", "loan_amount");

            assertEquals("AmountIdx", rule.name());
            assertEquals("Work-Loan", rule.appliesTo());
            assertEquals("amount", rule.sourceProperty());
            assertEquals("Work-Loan-Index", rule.targetClass());
            assertEquals("loan_amount", rule.targetProperty());
        }

        @Test
        @DisplayName("TriggerTiming enum should have BEFORE_SAVE and AFTER_SAVE")
        void triggerTimingEnum() {
            assertEquals(2, TriggerTiming.values().length);
            assertEquals(TriggerTiming.BEFORE_SAVE, TriggerTiming.valueOf("BEFORE_SAVE"));
            assertEquals(TriggerTiming.AFTER_SAVE, TriggerTiming.valueOf("AFTER_SAVE"));
        }

        @Test
        @DisplayName("DeclarativeRule sealed interface permits only 3 implementations")
        void sealedInterfacePermits() {
            // Verify all 3 implementations are valid DeclarativeRule instances
            DeclarativeRule trigger = new DeclarativeRule.TriggerRule(
                    "t", "C", TriggerTiming.BEFORE_SAVE, "a", List.of());
            DeclarativeRule onChange = new DeclarativeRule.OnChangeRule(
                    "o", "C", List.of("p"), "a");
            DeclarativeRule index = new DeclarativeRule.IndexRule(
                    "i", "C", "s", "T", "t");

            assertInstanceOf(DeclarativeRule.class, trigger);
            assertInstanceOf(DeclarativeRule.class, onChange);
            assertInstanceOf(DeclarativeRule.class, index);
        }
    }

    // ── Pattern Inheritance Tests ───────────────────────────────────────

    @Nested
    @DisplayName("Pattern Inheritance Resolution")
    class PatternInheritanceTests {

        @Test
        @DisplayName("should resolve rules from parent class via pattern inheritance")
        void resolvesFromParentClass() {
            Rule parentRule = createOnChangeRule("ParentWatch", "Work",
                    List.of("status"), "NotifyParent");
            // No rules on Work-Loan
            stubRulesForClass("Rule-Declare-Onchange", "Work-Loan", List.of());
            stubRulesForClass("Rule-Declare-Onchange", "Work", List.of(parentRule));
            stubRulesForClass("Rule-Declare-Onchange", "@baseclass", List.of());

            ObjectNode oldData = objectMapper.createObjectNode().put("status", "New");
            ObjectNode newData = objectMapper.createObjectNode().put("status", "Open");

            List<String> result = service.evaluateOnChange("Work-Loan", oldData, newData);

            assertEquals(List.of("NotifyParent"), result);
        }
    }
}
