package vn.com.fecredit.bpm.core.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.core.domain.*;
import vn.com.fecredit.bpm.core.exception.RuleNotFoundException;
import vn.com.fecredit.bpm.core.exception.RuleValidationException;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ClassHierarchyServiceTest {

    @Mock
    private RuleRepository ruleRepository;

    @Spy
    private ObjectMapper objectMapper = new ObjectMapper();

    @InjectMocks
    private ClassHierarchyService service;

    private static final String RULE_TYPE = "Rule-Obj-Class";

    // ─── createClass ─────────────────────────────────────────────────────────

    @Nested
    @DisplayName("createClass")
    class CreateClass {

        @Test
        @DisplayName("should create class with valid definition")
        void createsClassSuccessfully() {
            var definition = new ClassDefinition(
                    "Work-Loan", ClassType.ABSTRACT, "@baseclass", null, List.of(), "Loan work class");

            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, "Work-Loan", "Work-Loan"))
                    .thenReturn(Optional.empty());
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            ClassDefinition result = service.createClass(definition);

            assertThat(result.className()).isEqualTo("Work-Loan");
            assertThat(result.classType()).isEqualTo(ClassType.ABSTRACT);
            assertThat(result.inheritsFrom()).isEqualTo("@baseclass");

            ArgumentCaptor<Rule> captor = ArgumentCaptor.forClass(Rule.class);
            verify(ruleRepository).save(captor.capture());
            Rule saved = captor.getValue();
            assertThat(saved.getRuleType()).isEqualTo(RULE_TYPE);
            assertThat(saved.getName()).isEqualTo("Work-Loan");
            assertThat(saved.getAppliesTo()).isEqualTo("Work-Loan");
            assertThat(saved.getVersion()).isEqualTo("01.01.01");
            assertThat(saved.getStatus()).isEqualTo(RuleStatus.DRAFT);
            assertThat(saved.getContent().get("className").asText()).isEqualTo("Work-Loan");
        }

        @Test
        @DisplayName("should validate inheritsFrom references existing class")
        void validatesInheritsFromExists() {
            var definition = new ClassDefinition(
                    "Work-PersonalLoan", ClassType.CONCRETE, "Work-Loan", null, List.of("caseId"), "Personal loan");

            // Class doesn't exist yet
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, "Work-PersonalLoan", "Work-PersonalLoan"))
                    .thenReturn(Optional.empty());
            // Parent doesn't exist
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, "Work-Loan", "Work-Loan"))
                    .thenReturn(Optional.empty());

            assertThatThrownBy(() -> service.createClass(definition))
                    .isInstanceOf(RuleValidationException.class)
                    .hasMessageContaining("inheritsFrom")
                    .hasMessageContaining("Work-Loan");

            verify(ruleRepository, never()).save(any());
        }

        @Test
        @DisplayName("should allow @baseclass as inheritsFrom without validation")
        void allowsBaseClassAsParent() {
            var definition = new ClassDefinition(
                    "Work-", ClassType.ABSTRACT, "@baseclass", null, List.of(), "Work base class");

            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, "Work-", "Work-"))
                    .thenReturn(Optional.empty());
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            ClassDefinition result = service.createClass(definition);
            assertThat(result.className()).isEqualTo("Work-");
        }

        @Test
        @DisplayName("should reject blank className")
        void rejectsBlankClassName() {
            var definition = new ClassDefinition(
                    "", ClassType.ABSTRACT, "@baseclass", null, List.of(), "desc");

            assertThatThrownBy(() -> service.createClass(definition))
                    .isInstanceOf(RuleValidationException.class)
                    .hasMessageContaining("className must not be blank");
        }

        @Test
        @DisplayName("should reject null classType")
        void rejectsNullClassType() {
            var definition = new ClassDefinition(
                    "Work-Loan", null, "@baseclass", null, List.of(), "desc");

            assertThatThrownBy(() -> service.createClass(definition))
                    .isInstanceOf(RuleValidationException.class)
                    .hasMessageContaining("classType must not be null");
        }

        @Test
        @DisplayName("should reject duplicate className")
        void rejectsDuplicateClassName() {
            var definition = new ClassDefinition(
                    "Work-Loan", ClassType.ABSTRACT, "@baseclass", null, List.of(), "desc");

            Rule existingRule = Rule.builder().id(UUID.randomUUID()).build();
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, "Work-Loan", "Work-Loan"))
                    .thenReturn(Optional.of(existingRule));

            assertThatThrownBy(() -> service.createClass(definition))
                    .isInstanceOf(RuleValidationException.class)
                    .hasMessageContaining("already exists");
        }

        @Test
        @DisplayName("should accept all 6 class types")
        void acceptsAllClassTypes() {
            for (ClassType type : ClassType.values()) {
                String name = type.name() + "-TestClass";
                var definition = new ClassDefinition(
                        name, type, "@baseclass", null, List.of(), "test");

                when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, name, name))
                        .thenReturn(Optional.empty());
                when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

                ClassDefinition result = service.createClass(definition);
                assertThat(result.classType()).isEqualTo(type);
            }
        }

        @Test
        @DisplayName("should allow null inheritsFrom")
        void allowsNullInheritsFrom() {
            var definition = new ClassDefinition(
                    "Work-Loan", ClassType.ABSTRACT, null, null, List.of(), "desc");

            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, "Work-Loan", "Work-Loan"))
                    .thenReturn(Optional.empty());
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            ClassDefinition result = service.createClass(definition);
            assertThat(result.inheritsFrom()).isNull();
        }

        @Test
        @DisplayName("should detect circular inheritance via directedInheritance")
        void detectsCircularInheritance() {
            // Setup: A -> B -> A (circular)
            var parentContent = objectMapper.valueToTree(
                    new ClassDefinition("ParentClass", ClassType.ABSTRACT, "@baseclass",
                            "ChildClass", List.of(), "parent"));
            Rule parentRule = Rule.builder()
                    .id(UUID.randomUUID())
                    .ruleType(RULE_TYPE)
                    .name("ParentClass")
                    .content(parentContent)
                    .build();

            var definition = new ClassDefinition(
                    "ChildClass", ClassType.CONCRETE, "@baseclass",
                    "ParentClass", List.of(), "child");

            // ChildClass doesn't exist yet
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, "ChildClass", "ChildClass"))
                    .thenReturn(Optional.empty());
            // ParentClass exists and points back to ChildClass
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, "ParentClass", "ParentClass"))
                    .thenReturn(Optional.of(parentRule));

            assertThatThrownBy(() -> service.createClass(definition))
                    .isInstanceOf(RuleValidationException.class)
                    .hasMessageContaining("Circular inheritance");
        }
    }

    // ─── getClass ────────────────────────────────────────────────────────────

    @Nested
    @DisplayName("getClass")
    class GetClass {

        @Test
        @DisplayName("should return class definition by className")
        void returnsClassByName() {
            var content = objectMapper.valueToTree(
                    new ClassDefinition("Work-Loan", ClassType.ABSTRACT, "@baseclass", null, List.of(), "desc"));
            Rule rule = Rule.builder()
                    .id(UUID.randomUUID())
                    .ruleType(RULE_TYPE)
                    .name("Work-Loan")
                    .content(content)
                    .build();

            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, "Work-Loan", "Work-Loan"))
                    .thenReturn(Optional.of(rule));

            ClassDefinition result = service.getClass("Work-Loan");
            assertThat(result.className()).isEqualTo("Work-Loan");
            assertThat(result.classType()).isEqualTo(ClassType.ABSTRACT);
        }

        @Test
        @DisplayName("should return synthetic @baseclass definition")
        void returnsBaseClass() {
            ClassDefinition result = service.getClass("@baseclass");
            assertThat(result.className()).isEqualTo("@baseclass");
            assertThat(result.classType()).isEqualTo(ClassType.ABSTRACT);
            verifyNoInteractions(ruleRepository);
        }

        @Test
        @DisplayName("should throw when class not found")
        void throwsWhenNotFound() {
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, "NonExistent", "NonExistent"))
                    .thenReturn(Optional.empty());

            assertThatThrownBy(() -> service.getClass("NonExistent"))
                    .isInstanceOf(RuleNotFoundException.class)
                    .hasMessageContaining("NonExistent");
        }
    }

    // ─── getAllClasses ────────────────────────────────────────────────────────

    @Nested
    @DisplayName("getAllClasses")
    class GetAllClasses {

        @Test
        @DisplayName("should return all class definitions")
        void returnsAllClasses() {
            var content1 = objectMapper.valueToTree(
                    new ClassDefinition("Work-", ClassType.ABSTRACT, "@baseclass", null, List.of(), "Work base"));
            var content2 = objectMapper.valueToTree(
                    new ClassDefinition("Data-", ClassType.ABSTRACT, "@baseclass", null, List.of(), "Data base"));

            Rule rule1 = Rule.builder().id(UUID.randomUUID()).ruleType(RULE_TYPE).name("Work-").content(content1).build();
            Rule rule2 = Rule.builder().id(UUID.randomUUID()).ruleType(RULE_TYPE).name("Data-").content(content2).build();

            when(ruleRepository.findByRuleType(RULE_TYPE)).thenReturn(List.of(rule1, rule2));

            List<ClassDefinition> result = service.getAllClasses();
            assertThat(result).hasSize(2);
            assertThat(result).extracting(ClassDefinition::className).containsExactly("Work-", "Data-");
        }

        @Test
        @DisplayName("should return empty list when no classes exist")
        void returnsEmptyList() {
            when(ruleRepository.findByRuleType(RULE_TYPE)).thenReturn(List.of());

            List<ClassDefinition> result = service.getAllClasses();
            assertThat(result).isEmpty();
        }
    }

    // ─── buildPatternInheritanceChain ────────────────────────────────────────

    @Nested
    @DisplayName("buildPatternInheritanceChain")
    class BuildPatternInheritanceChain {

        @Test
        @DisplayName("should build chain for multi-segment class name")
        void buildsChainForMultiSegment() {
            List<String> chain = service.buildPatternInheritanceChain("FeCredit-LoanApp-Work-PersonalLoan");

            assertThat(chain).containsExactly(
                    "FeCredit-LoanApp-Work-PersonalLoan",
                    "FeCredit-LoanApp-Work",
                    "FeCredit-LoanApp",
                    "FeCredit",
                    "@baseclass"
            );
        }

        @Test
        @DisplayName("should build chain for two-segment class name")
        void buildsChainForTwoSegments() {
            List<String> chain = service.buildPatternInheritanceChain("Work-Loan");

            assertThat(chain).containsExactly(
                    "Work-Loan",
                    "Work",
                    "@baseclass"
            );
        }

        @Test
        @DisplayName("should return only @baseclass for @baseclass input")
        void returnsBaseClassForBaseClass() {
            List<String> chain = service.buildPatternInheritanceChain("@baseclass");

            assertThat(chain).containsExactly("@baseclass");
        }

        @Test
        @DisplayName("should handle single-segment class name")
        void handlesSingleSegment() {
            List<String> chain = service.buildPatternInheritanceChain("Work");

            assertThat(chain).containsExactly("Work", "@baseclass");
        }

        @Test
        @DisplayName("should return @baseclass for null input")
        void handlesNull() {
            List<String> chain = service.buildPatternInheritanceChain(null);

            assertThat(chain).containsExactly("@baseclass");
        }

        @Test
        @DisplayName("should return @baseclass for blank input")
        void handlesBlank() {
            List<String> chain = service.buildPatternInheritanceChain("");

            assertThat(chain).containsExactly("@baseclass");
        }

        @Test
        @DisplayName("chain should always end with @baseclass")
        void alwaysEndsWithBaseClass() {
            List<String> chain = service.buildPatternInheritanceChain("A-B-C-D-E");

            assertThat(chain.getLast()).isEqualTo("@baseclass");
            assertThat(chain).containsExactly("A-B-C-D-E", "A-B-C-D", "A-B-C", "A-B", "A", "@baseclass");
        }

        @Test
        @DisplayName("chain should include the original class as first element")
        void startsWithOriginalClass() {
            List<String> chain = service.buildPatternInheritanceChain("FeCredit-LoanApp-Work");

            assertThat(chain.getFirst()).isEqualTo("FeCredit-LoanApp-Work");
        }

        @Test
        @DisplayName("each element should be a prefix of the previous one (minus last segment)")
        void eachElementIsPrefix() {
            List<String> chain = service.buildPatternInheritanceChain("A-B-C-D");

            // Verify each element (except @baseclass) is a prefix of the previous
            for (int i = 1; i < chain.size() - 1; i++) {
                assertThat(chain.get(i - 1)).startsWith(chain.get(i));
            }
        }

        @Test
        @DisplayName("returned list should be unmodifiable")
        void returnedListIsUnmodifiable() {
            List<String> chain = service.buildPatternInheritanceChain("Work-Loan");

            assertThatThrownBy(() -> chain.add("extra"))
                    .isInstanceOf(UnsupportedOperationException.class);
        }
    }
}
