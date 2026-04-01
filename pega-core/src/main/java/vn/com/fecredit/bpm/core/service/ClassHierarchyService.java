package vn.com.fecredit.bpm.core.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.com.fecredit.bpm.core.domain.*;
import vn.com.fecredit.bpm.core.exception.RuleNotFoundException;
import vn.com.fecredit.bpm.core.exception.RuleValidationException;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

/**
 * Service for managing Class Hierarchy — stores class definitions as Rules
 * with rule_type = "Rule-Obj-Class" and JSONB content containing ClassDefinition fields.
 *
 * Supports:
 * - CRUD for class definitions (B1.1-B1.5)
 * - Pattern Inheritance chain building (B2.1-B2.2)
 * - Circular inheritance detection
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ClassHierarchyService {

    static final String RULE_TYPE = "Rule-Obj-Class";
    static final String BASE_CLASS = "@baseclass";

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;

    // ─── Create ──────────────────────────────────────────────────────────────

    /**
     * Creates a new class definition, stored as a Rule with rule_type = "Rule-Obj-Class".
     * Validates:
     * - className is not blank
     * - classType is one of the 6 supported types
     * - inheritsFrom references an existing class (or is @baseclass)
     * - No circular inheritance
     */
    @Transactional
    public ClassDefinition createClass(ClassDefinition definition) {
        validate(definition, false);

        JsonNode content = objectMapper.valueToTree(definition);
        var now = Instant.now();
        var rule = Rule.builder()
                .id(UUID.randomUUID())
                .ruleType(RULE_TYPE)
                .name(definition.className())
                .appliesTo(definition.className())
                .version("01.01.01")
                .status(RuleStatus.DRAFT)
                .content(content)
                .createdAt(now)
                .updatedAt(now)
                .build();

        ruleRepository.save(rule);
        log.info("Created class: {} (type={}, inheritsFrom={})",
                definition.className(), definition.classType(), definition.inheritsFrom());
        return definition;
    }

    /**
     * Updates an existing class definition. Skips "already exists" check,
     * validates inheritsFrom and detects circular inheritance.
     */
    @Transactional
    public ClassDefinition updateClass(ClassDefinition definition) {
        validate(definition, true);

        Rule existingRule = findClassRule(definition.className());
        JsonNode content = objectMapper.valueToTree(definition);
        var now = Instant.now();
        var updatedRule = Rule.builder()
                .id(existingRule.getId())
                .ruleType(RULE_TYPE)
                .name(definition.className())
                .appliesTo(definition.className())
                .version(existingRule.getVersion())
                .status(existingRule.getStatus())
                .content(content)
                .createdAt(existingRule.getCreatedAt())
                .updatedAt(now)
                .build();

        ruleRepository.save(updatedRule);
        log.info("Updated class: {} (inheritsFrom={})",
                definition.className(), definition.inheritsFrom());
        return definition;
    }

    // ─── Read ────────────────────────────────────────────────────────────────

    /**
     * Gets a class definition by className.
     */
    @Transactional(readOnly = true)
    public ClassDefinition getClass(String className) {
        if (BASE_CLASS.equals(className)) {
            return new ClassDefinition(BASE_CLASS, ClassType.ABSTRACT, null, null, List.of(), "Root base class");
        }
        Rule rule = findClassRule(className);
        return deserialize(rule);
    }

    /**
     * Returns all class definitions as a flat list.
     */
    @Transactional(readOnly = true)
    public List<ClassDefinition> getAllClasses() {
        return ruleRepository.findByRuleType(RULE_TYPE).stream()
                .map(this::deserialize)
                .collect(Collectors.toList());
    }

    // ─── Pattern Inheritance ─────────────────────────────────────────────────

    /**
     * Builds the Pattern Inheritance chain by stripping name segments from right to left
     * using '-' as separator, ending with @baseclass.
     *
     * Example: "FeCredit-LoanApp-Work-PersonalLoan" →
     *   ["FeCredit-LoanApp-Work-PersonalLoan", "FeCredit-LoanApp-Work", "FeCredit-LoanApp", "FeCredit", "@baseclass"]
     *
     * Special case: "@baseclass" → ["@baseclass"]
     */
    public List<String> buildPatternInheritanceChain(String className) {
        if (className == null || className.isBlank()) {
            return List.of(BASE_CLASS);
        }
        if (BASE_CLASS.equals(className)) {
            return List.of(BASE_CLASS);
        }

        List<String> chain = new ArrayList<>();
        String current = className;
        chain.add(current);

        while (current.contains("-")) {
            int lastDash = current.lastIndexOf('-');
            current = current.substring(0, lastDash);
            chain.add(current);
        }

        chain.add(BASE_CLASS);
        return Collections.unmodifiableList(chain);
    }

    // ─── Validation ──────────────────────────────────────────────────────────

    private void validate(ClassDefinition definition, boolean isUpdate) {
        List<String> errors = new ArrayList<>();

        if (definition.className() == null || definition.className().isBlank()) {
            errors.add("className must not be blank");
        }
        if (definition.classType() == null) {
            errors.add("classType must not be null");
        }

        // Check className doesn't already exist (skip for updates)
        if (!isUpdate && definition.className() != null && !definition.className().isBlank()) {
            Optional<Rule> existing = ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    RULE_TYPE, definition.className(), definition.className());
            if (existing.isPresent()) {
                errors.add("Class '%s' already exists".formatted(definition.className()));
            }
        }

        // Validate inheritsFrom references an existing class or is @baseclass
        String inheritsFrom = definition.inheritsFrom();
        if (inheritsFrom != null && !inheritsFrom.isBlank() && !BASE_CLASS.equals(inheritsFrom)) {
            Optional<Rule> parent = ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    RULE_TYPE, inheritsFrom, inheritsFrom);
            if (parent.isEmpty()) {
                errors.add("inheritsFrom '%s' does not reference an existing class".formatted(inheritsFrom));
            }
        }

        // Detect circular inheritance via inheritsFrom chain
        if (inheritsFrom != null && !inheritsFrom.isBlank() && !BASE_CLASS.equals(inheritsFrom)) {
            detectCircularInheritsFrom(definition.className(), inheritsFrom, errors);
        }

        // Detect circular inheritance via directedInheritance
        if (definition.directedInheritance() != null && !definition.directedInheritance().isBlank()) {
            detectCircularInheritance(definition.className(), definition.directedInheritance(), errors);
        }

        if (!errors.isEmpty()) {
            throw new RuleValidationException(errors);
        }
    }

    private void detectCircularInheritsFrom(String className, String parent, List<String> errors) {
        Set<String> visited = new HashSet<>();
        visited.add(className);
        String current = parent;

        while (current != null && !current.isBlank() && !BASE_CLASS.equals(current)) {
            if (!visited.add(current)) {
                errors.add("Circular inheritance detected: '%s' → '%s' creates a cycle".formatted(className, current));
                return;
            }
            Optional<Rule> parentRule = ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    RULE_TYPE, current, current);
            if (parentRule.isEmpty()) break;
            ClassDefinition parentDef = deserialize(parentRule.get());
            current = parentDef.inheritsFrom();
        }
    }

    private void detectCircularInheritance(String className, String directedParent, List<String> errors) {
        Set<String> visited = new HashSet<>();
        visited.add(className);
        String current = directedParent;

        while (current != null && !current.isBlank() && !BASE_CLASS.equals(current)) {
            if (!visited.add(current)) {
                errors.add("Circular inheritance detected: '%s' → '%s' creates a cycle".formatted(className, current));
                return;
            }
            // Look up the directed parent's own directedInheritance
            Optional<Rule> parentRule = ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    RULE_TYPE, current, current);
            if (parentRule.isEmpty()) {
                break; // Parent doesn't exist yet — will be caught by inheritsFrom validation
            }
            ClassDefinition parentDef = deserialize(parentRule.get());
            current = parentDef.directedInheritance();
        }
    }

    // ─── Internal helpers ────────────────────────────────────────────────────

    private Rule findClassRule(String className) {
        return ruleRepository.findByRuleTypeAndNameAndAppliesTo(RULE_TYPE, className, className)
                .orElseThrow(() -> new RuleNotFoundException("Class not found: " + className));
    }

    private ClassDefinition deserialize(Rule rule) {
        try {
            return objectMapper.treeToValue(rule.getContent(), ClassDefinition.class);
        } catch (Exception e) {
            throw new IllegalStateException("Failed to deserialize ClassDefinition from rule: " + rule.getId(), e);
        }
    }
}
