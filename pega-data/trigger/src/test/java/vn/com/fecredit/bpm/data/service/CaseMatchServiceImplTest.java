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
class CaseMatchServiceImplTest {

    @Mock
    private RuleRepository ruleRepository;

    private ObjectMapper objectMapper;
    private CaseMatchServiceImpl service;

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        service = new CaseMatchServiceImpl(ruleRepository);
    }

    // ── Helper methods ──────────────────────────────────────────────────

    private Rule createCaseMatchRule(String name, String appliesTo,
                                     List<String> mustMatchProps,
                                     List<WeightedMatch> weightedMatches,
                                     int threshold) {
        ObjectNode content = objectMapper.createObjectNode();

        ArrayNode mustMatchArray = objectMapper.createArrayNode();
        mustMatchProps.forEach(mustMatchArray::add);
        content.set("mustMatchProperties", mustMatchArray);

        ArrayNode wmArray = objectMapper.createArrayNode();
        for (WeightedMatch wm : weightedMatches) {
            ObjectNode wmNode = objectMapper.createObjectNode();
            wmNode.put("property", wm.property());
            wmNode.put("weight", wm.weight());
            wmNode.put("operator", wm.operator().name());
            wmArray.add(wmNode);
        }
        content.set("weightedMatches", wmArray);
        content.put("threshold", threshold);

        return Rule.builder()
                .id(UUID.randomUUID())
                .ruleType("Rule-Declare-CaseMatch")
                .name(name)
                .appliesTo(appliesTo)
                .version("01.01.01")
                .status(RuleStatus.AVAILABLE)
                .content(content)
                .build();
    }

    private ObjectNode caseNode(String caseId, String name, String email, String phone) {
        ObjectNode node = objectMapper.createObjectNode();
        if (caseId != null) node.put("caseId", caseId);
        if (name != null) node.put("name", name);
        if (email != null) node.put("email", email);
        if (phone != null) node.put("phone", phone);
        return node;
    }

    private ObjectNode nestedCaseNode(String caseId, String customerName, String customerEmail) {
        ObjectNode node = objectMapper.createObjectNode();
        if (caseId != null) node.put("caseId", caseId);
        ObjectNode customer = objectMapper.createObjectNode();
        customer.put("Name", customerName);
        customer.put("Email", customerEmail);
        node.set("Customer", customer);
        return node;
    }

    private void stubRulesForClass(String appliesTo, List<Rule> rules) {
        when(ruleRepository.findAllForResolution(
                eq(CaseMatchServiceImpl.CASE_MATCH_RULE_TYPE), eq(appliesTo), anyList()))
                .thenReturn(rules);
    }

    // ── findDuplicates Tests ────────────────────────────────────────────

    @Nested
    @DisplayName("findDuplicates")
    class FindDuplicatesTests {

        @Test
        @DisplayName("returns empty when no CaseMatch rules exist")
        void returnsEmptyWhenNoRules() {
            stubRulesForClass("Work-Loan", List.of());
            stubRulesForClass("Work", List.of());
            stubRulesForClass("@baseclass", List.of());

            JsonNode caseData = caseNode(null, "John", "john@test.com", "123");
            List<JsonNode> existing = List.of(caseNode("C-1001", "John", "john@test.com", "123"));

            List<CaseMatchResult> results = service.findDuplicates("Work-Loan", caseData, existing);

            assertTrue(results.isEmpty());
        }

        @Test
        @DisplayName("detects exact duplicate with mustMatch only")
        void detectsExactDuplicateWithMustMatch() {
            Rule rule = createCaseMatchRule("DupCheck", "Work-Loan",
                    List.of("email"), List.of(), 0);
            stubRulesForClass("Work-Loan", List.of(rule));
            stubRulesForClass("Work", List.of());
            stubRulesForClass("@baseclass", List.of());

            JsonNode caseData = caseNode(null, "John", "john@test.com", "123");
            List<JsonNode> existing = List.of(
                    caseNode("C-1001", "Jane", "john@test.com", "456"),
                    caseNode("C-1002", "Bob", "bob@test.com", "789")
            );

            List<CaseMatchResult> results = service.findDuplicates("Work-Loan", caseData, existing);

            assertEquals(1, results.size());
            assertEquals("C-1001", results.get(0).caseId());
            assertEquals(100, results.get(0).matchScore());
        }

        @Test
        @DisplayName("skips case when mustMatch property does not match")
        void skipsCaseWhenMustMatchFails() {
            Rule rule = createCaseMatchRule("DupCheck", "Work-Loan",
                    List.of("email"),
                    List.of(new WeightedMatch("name", 50, MatchOperator.EXACT)),
                    0);
            stubRulesForClass("Work-Loan", List.of(rule));
            stubRulesForClass("Work", List.of());
            stubRulesForClass("@baseclass", List.of());

            JsonNode caseData = caseNode(null, "John", "john@test.com", "123");
            List<JsonNode> existing = List.of(
                    caseNode("C-1001", "John", "different@test.com", "123")
            );

            List<CaseMatchResult> results = service.findDuplicates("Work-Loan", caseData, existing);

            assertTrue(results.isEmpty());
        }

        @Test
        @DisplayName("computes weighted score correctly")
        void computesWeightedScoreCorrectly() {
            Rule rule = createCaseMatchRule("DupCheck", "Work-Loan",
                    List.of(),
                    List.of(
                            new WeightedMatch("name", 40, MatchOperator.EXACT),
                            new WeightedMatch("email", 40, MatchOperator.EXACT),
                            new WeightedMatch("phone", 20, MatchOperator.EXACT)
                    ),
                    0);
            stubRulesForClass("Work-Loan", List.of(rule));
            stubRulesForClass("Work", List.of());
            stubRulesForClass("@baseclass", List.of());

            JsonNode caseData = caseNode(null, "John", "john@test.com", "123");
            // Only name and email match (40+40=80 out of 100)
            List<JsonNode> existing = List.of(
                    caseNode("C-1001", "John", "john@test.com", "999")
            );

            List<CaseMatchResult> results = service.findDuplicates("Work-Loan", caseData, existing);

            assertEquals(1, results.size());
            assertEquals(80, results.get(0).matchScore());
        }

        @Test
        @DisplayName("filters by threshold")
        void filtersByThreshold() {
            Rule rule = createCaseMatchRule("DupCheck", "Work-Loan",
                    List.of(),
                    List.of(
                            new WeightedMatch("name", 50, MatchOperator.EXACT),
                            new WeightedMatch("email", 50, MatchOperator.EXACT)
                    ),
                    75);
            stubRulesForClass("Work-Loan", List.of(rule));
            stubRulesForClass("Work", List.of());
            stubRulesForClass("@baseclass", List.of());

            JsonNode caseData = caseNode(null, "John", "john@test.com", "123");
            List<JsonNode> existing = List.of(
                    caseNode("C-1001", "John", "john@test.com", "456"),  // score=100 → pass
                    caseNode("C-1002", "John", "bob@test.com", "789")    // score=50 → fail threshold
            );

            List<CaseMatchResult> results = service.findDuplicates("Work-Loan", caseData, existing);

            assertEquals(1, results.size());
            assertEquals("C-1001", results.get(0).caseId());
            assertEquals(100, results.get(0).matchScore());
        }

        @Test
        @DisplayName("sorts results by matchScore descending")
        void sortsResultsByScoreDescending() {
            Rule rule = createCaseMatchRule("DupCheck", "Work-Loan",
                    List.of(),
                    List.of(
                            new WeightedMatch("name", 50, MatchOperator.EXACT),
                            new WeightedMatch("email", 50, MatchOperator.EXACT)
                    ),
                    0);
            stubRulesForClass("Work-Loan", List.of(rule));
            stubRulesForClass("Work", List.of());
            stubRulesForClass("@baseclass", List.of());

            JsonNode caseData = caseNode(null, "John", "john@test.com", "123");
            List<JsonNode> existing = List.of(
                    caseNode("C-1001", "John", "bob@test.com", "456"),    // score=50
                    caseNode("C-1002", "John", "john@test.com", "789")    // score=100
            );

            List<CaseMatchResult> results = service.findDuplicates("Work-Loan", caseData, existing);

            assertEquals(2, results.size());
            assertEquals("C-1002", results.get(0).caseId());
            assertEquals(100, results.get(0).matchScore());
            assertEquals("C-1001", results.get(1).caseId());
            assertEquals(50, results.get(1).matchScore());
        }

        @Test
        @DisplayName("supports nested property paths")
        void supportsNestedPropertyPaths() {
            Rule rule = createCaseMatchRule("DupCheck", "Work-Loan",
                    List.of("Customer.Email"),
                    List.of(),
                    0);
            stubRulesForClass("Work-Loan", List.of(rule));
            stubRulesForClass("Work", List.of());
            stubRulesForClass("@baseclass", List.of());

            JsonNode caseData = nestedCaseNode(null, "John", "john@test.com");
            List<JsonNode> existing = List.of(
                    nestedCaseNode("C-1001", "Jane", "john@test.com"),
                    nestedCaseNode("C-1002", "Bob", "bob@test.com")
            );

            List<CaseMatchResult> results = service.findDuplicates("Work-Loan", caseData, existing);

            assertEquals(1, results.size());
            assertEquals("C-1001", results.get(0).caseId());
        }
    }

    // ── operatorMatches Tests ───────────────────────────────────────────

    @Nested
    @DisplayName("operatorMatches")
    class OperatorMatchesTests {

        @Test
        @DisplayName("EXACT matches case-insensitively")
        void exactMatchesCaseInsensitive() {
            JsonNode source = objectMapper.valueToTree("John");
            JsonNode target = objectMapper.valueToTree("john");
            assertTrue(service.operatorMatches(source, target, MatchOperator.EXACT));
        }

        @Test
        @DisplayName("CONTAINS matches substring")
        void containsMatchesSubstring() {
            JsonNode source = objectMapper.valueToTree("john");
            JsonNode target = objectMapper.valueToTree("john.doe@test.com");
            assertTrue(service.operatorMatches(source, target, MatchOperator.CONTAINS));
        }

        @Test
        @DisplayName("STARTS_WITH matches prefix")
        void startsWithMatchesPrefix() {
            JsonNode source = objectMapper.valueToTree("john");
            JsonNode target = objectMapper.valueToTree("john.doe");
            assertTrue(service.operatorMatches(source, target, MatchOperator.STARTS_WITH));
        }

        @Test
        @DisplayName("returns false when source is null")
        void returnsFalseWhenSourceNull() {
            JsonNode target = objectMapper.valueToTree("john");
            assertFalse(service.operatorMatches(null, target, MatchOperator.EXACT));
        }

        @Test
        @DisplayName("returns false when target is null")
        void returnsFalseWhenTargetNull() {
            JsonNode source = objectMapper.valueToTree("john");
            assertFalse(service.operatorMatches(source, null, MatchOperator.EXACT));
        }
    }

    // ── valuesMatchExact Tests ──────────────────────────────────────────

    @Nested
    @DisplayName("valuesMatchExact")
    class ValuesMatchExactTests {

        @Test
        @DisplayName("both null values match")
        void bothNullMatch() {
            assertTrue(service.valuesMatchExact(null, null));
        }

        @Test
        @DisplayName("one null does not match")
        void oneNullDoesNotMatch() {
            JsonNode value = objectMapper.valueToTree("test");
            assertFalse(service.valuesMatchExact(null, value));
            assertFalse(service.valuesMatchExact(value, null));
        }

        @Test
        @DisplayName("text values match case-insensitively")
        void textMatchesCaseInsensitive() {
            JsonNode a = objectMapper.valueToTree("Hello");
            JsonNode b = objectMapper.valueToTree("hello");
            assertTrue(service.valuesMatchExact(a, b));
        }

        @Test
        @DisplayName("numeric values match exactly")
        void numericValuesMatch() {
            JsonNode a = objectMapper.valueToTree(42);
            JsonNode b = objectMapper.valueToTree(42);
            assertTrue(service.valuesMatchExact(a, b));
        }

        @Test
        @DisplayName("different numeric values do not match")
        void differentNumericsDontMatch() {
            JsonNode a = objectMapper.valueToTree(42);
            JsonNode b = objectMapper.valueToTree(43);
            assertFalse(service.valuesMatchExact(a, b));
        }
    }

    // ── resolveJsonPath Tests ───────────────────────────────────────────

    @Nested
    @DisplayName("resolveJsonPath")
    class ResolveJsonPathTests {

        @Test
        @DisplayName("resolves simple property")
        void resolvesSimpleProperty() {
            ObjectNode data = objectMapper.createObjectNode();
            data.put("name", "John");
            JsonNode result = service.resolveJsonPath(data, "name");
            assertEquals("John", result.asText());
        }

        @Test
        @DisplayName("resolves nested property with dot notation")
        void resolvesNestedProperty() {
            ObjectNode data = objectMapper.createObjectNode();
            ObjectNode customer = objectMapper.createObjectNode();
            customer.put("Name", "John");
            data.set("Customer", customer);
            JsonNode result = service.resolveJsonPath(data, "Customer.Name");
            assertEquals("John", result.asText());
        }

        @Test
        @DisplayName("strips leading dot from path")
        void stripsLeadingDot() {
            ObjectNode data = objectMapper.createObjectNode();
            data.put("name", "John");
            JsonNode result = service.resolveJsonPath(data, ".name");
            assertEquals("John", result.asText());
        }

        @Test
        @DisplayName("returns null for missing property")
        void returnsNullForMissing() {
            ObjectNode data = objectMapper.createObjectNode();
            assertNull(service.resolveJsonPath(data, "nonexistent"));
        }

        @Test
        @DisplayName("returns null for null data")
        void returnsNullForNullData() {
            assertNull(service.resolveJsonPath(null, "name"));
        }
    }

    // ── parseDefinition Tests ───────────────────────────────────────────

    @Nested
    @DisplayName("parseDefinition")
    class ParseDefinitionTests {

        @Test
        @DisplayName("parses complete CaseMatch rule content")
        void parsesCompleteRule() {
            Rule rule = createCaseMatchRule("DupCheck", "Work-Loan",
                    List.of("email", "phone"),
                    List.of(
                            new WeightedMatch("name", 60, MatchOperator.EXACT),
                            new WeightedMatch("address", 40, MatchOperator.CONTAINS)
                    ),
                    70);

            CaseMatchDefinition def = service.parseDefinition(rule);

            assertEquals("DupCheck", def.name());
            assertEquals("Work-Loan", def.appliesTo());
            assertEquals(List.of("email", "phone"), def.mustMatchProperties());
            assertEquals(2, def.weightedMatches().size());
            assertEquals("name", def.weightedMatches().get(0).property());
            assertEquals(60, def.weightedMatches().get(0).weight());
            assertEquals(MatchOperator.EXACT, def.weightedMatches().get(0).operator());
            assertEquals(70, def.threshold());
        }

        @Test
        @DisplayName("clamps threshold to 0-100 range")
        void clampsThreshold() {
            ObjectNode content = objectMapper.createObjectNode();
            content.set("mustMatchProperties", objectMapper.createArrayNode());
            content.set("weightedMatches", objectMapper.createArrayNode());
            content.put("threshold", 150);

            Rule rule = Rule.builder()
                    .id(UUID.randomUUID())
                    .ruleType("Rule-Declare-CaseMatch")
                    .name("Test")
                    .appliesTo("Work-Loan")
                    .version("01.01.01")
                    .status(RuleStatus.AVAILABLE)
                    .content(content)
                    .build();

            CaseMatchDefinition def = service.parseDefinition(rule);
            assertEquals(100, def.threshold());
        }
    }
}
