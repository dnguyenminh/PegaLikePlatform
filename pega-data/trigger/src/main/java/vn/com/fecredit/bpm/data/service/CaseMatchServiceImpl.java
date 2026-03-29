package vn.com.fecredit.bpm.data.service;

import com.fasterxml.jackson.databind.JsonNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * Implementation of {@link CaseMatchService} for detecting duplicate Cases.
 * Follows the same pattern as {@link DeclarativeRuleServiceImpl} for rule resolution.
 */
@Service
public class CaseMatchServiceImpl implements CaseMatchService {

    private static final Logger log = LoggerFactory.getLogger(CaseMatchServiceImpl.class);

    static final String CASE_MATCH_RULE_TYPE = "Rule-Declare-CaseMatch";
    private static final List<RuleStatus> ACTIVE_STATUSES = List.of(RuleStatus.AVAILABLE, RuleStatus.FINAL);

    private final RuleRepository ruleRepository;

    public CaseMatchServiceImpl(RuleRepository ruleRepository) {
        this.ruleRepository = ruleRepository;
    }

    @Override
    public List<CaseMatchResult> findDuplicates(String className, JsonNode caseData, List<JsonNode> existingCases) {
        List<CaseMatchDefinition> definitions = resolveDefinitions(className);
        if (definitions.isEmpty()) {
            log.debug("No CaseMatch definitions found for class={}", className);
            return List.of();
        }

        List<CaseMatchResult> allResults = new ArrayList<>();

        for (CaseMatchDefinition definition : definitions) {
            for (JsonNode existingCase : existingCases) {
                CaseMatchResult result = evaluateMatch(definition, caseData, existingCase);
                if (result != null) {
                    allResults.add(result);
                }
            }
        }

        // Sort by matchScore descending
        allResults.sort(Comparator.comparingInt(CaseMatchResult::matchScore).reversed());
        return allResults;
    }

    // ── Match evaluation ────────────────────────────────────────────────

    /**
     * Evaluate a single existing case against the CaseMatch definition.
     * Returns null if the case doesn't meet the threshold.
     */
    CaseMatchResult evaluateMatch(CaseMatchDefinition definition, JsonNode caseData, JsonNode existingCase) {
        String caseId = existingCase.has("caseId") ? existingCase.get("caseId").asText() : "unknown";
        List<String> matchedProperties = new ArrayList<>();

        // Step 1: Check mustMatch properties — all must match exactly
        for (String property : definition.mustMatchProperties()) {
            JsonNode sourceValue = resolveJsonPath(caseData, property);
            JsonNode targetValue = resolveJsonPath(existingCase, property);

            if (!valuesMatchExact(sourceValue, targetValue)) {
                // Any mustMatch failure → skip this case entirely
                return null;
            }
            matchedProperties.add(property);
        }

        // Step 2: Compute weighted score for weightedMatch properties
        int totalWeight = 0;
        int earnedWeight = 0;

        for (WeightedMatch wm : definition.weightedMatches()) {
            totalWeight += wm.weight();
            JsonNode sourceValue = resolveJsonPath(caseData, wm.property());
            JsonNode targetValue = resolveJsonPath(existingCase, wm.property());

            if (operatorMatches(sourceValue, targetValue, wm.operator())) {
                earnedWeight += wm.weight();
                matchedProperties.add(wm.property());
            }
        }

        // Step 3: Normalize score to 0-100
        int score;
        if (totalWeight == 0) {
            // No weighted matches defined — if mustMatch passed, score is 100
            score = definition.mustMatchProperties().isEmpty() ? 0 : 100;
        } else {
            score = (int) Math.round((double) earnedWeight / totalWeight * 100);
        }

        // Step 4: Apply threshold
        if (score < definition.threshold()) {
            return null;
        }

        log.debug("CaseMatch hit: caseId={}, score={}, matched={}", caseId, score, matchedProperties);
        return new CaseMatchResult(caseId, score, matchedProperties);
    }

    // ── Operator matching ───────────────────────────────────────────────

    /**
     * Check if two values match according to the given operator.
     */
    boolean operatorMatches(JsonNode source, JsonNode target, MatchOperator operator) {
        String sourceText = toText(source);
        String targetText = toText(target);

        if (sourceText == null || targetText == null) {
            return false;
        }

        return switch (operator) {
            case EXACT -> sourceText.equalsIgnoreCase(targetText);
            case CONTAINS -> targetText.toLowerCase().contains(sourceText.toLowerCase());
            case STARTS_WITH -> targetText.toLowerCase().startsWith(sourceText.toLowerCase());
        };
    }

    /**
     * Check if two values match exactly (case-insensitive for text, exact for other types).
     */
    boolean valuesMatchExact(JsonNode source, JsonNode target) {
        if (isEmptyNode(source) && isEmptyNode(target)) return true;
        if (isEmptyNode(source) || isEmptyNode(target)) return false;

        // For text nodes, compare case-insensitively
        if (source.isTextual() && target.isTextual()) {
            return source.asText().equalsIgnoreCase(target.asText());
        }

        return source.equals(target);
    }

    // ── Rule resolution ─────────────────────────────────────────────────

    List<CaseMatchDefinition> resolveDefinitions(String className) {
        List<String> classChain = buildPatternInheritanceChain(className);
        List<CaseMatchDefinition> definitions = new ArrayList<>();

        for (String cls : classChain) {
            List<Rule> rules = ruleRepository.findAllForResolution(CASE_MATCH_RULE_TYPE, cls, ACTIVE_STATUSES);
            for (Rule rule : rules) {
                definitions.add(parseDefinition(rule));
            }
        }
        return definitions;
    }

    private List<String> buildPatternInheritanceChain(String className) {
        List<String> chain = new ArrayList<>();
        chain.add(className);
        String current = className;
        while (current.contains("-")) {
            current = current.substring(0, current.lastIndexOf('-'));
            chain.add(current);
        }
        if (!"@baseclass".equals(className)) {
            chain.add("@baseclass");
        }
        return chain;
    }

    // ── Rule parsing ────────────────────────────────────────────────────

    CaseMatchDefinition parseDefinition(Rule rule) {
        JsonNode content = rule.getContent();
        String name = rule.getName();
        String appliesTo = rule.getAppliesTo();

        List<String> mustMatchProperties = parseStringList(content.get("mustMatchProperties"));
        List<WeightedMatch> weightedMatches = parseWeightedMatches(content.get("weightedMatches"));
        int threshold = content.has("threshold") ? content.get("threshold").asInt(0) : 0;
        // Clamp threshold to 0-100
        threshold = Math.max(0, Math.min(100, threshold));

        return new CaseMatchDefinition(name, appliesTo, mustMatchProperties, weightedMatches, threshold);
    }

    private List<WeightedMatch> parseWeightedMatches(JsonNode arrayNode) {
        List<WeightedMatch> result = new ArrayList<>();
        if (arrayNode != null && arrayNode.isArray()) {
            for (JsonNode element : arrayNode) {
                String property = getText(element, "property");
                int weight = element.has("weight") ? element.get("weight").asInt(1) : 1;
                MatchOperator operator = parseOperator(getText(element, "operator"));
                result.add(new WeightedMatch(property, weight, operator));
            }
        }
        return result;
    }

    private MatchOperator parseOperator(String value) {
        if (value == null || value.isBlank()) {
            return MatchOperator.EXACT;
        }
        try {
            return MatchOperator.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            return MatchOperator.EXACT;
        }
    }

    // ── Helpers ─────────────────────────────────────────────────────────

    /**
     * Resolve a dot-notation property path from a JsonNode.
     * Leading dot is stripped: ".Customer.Name" → Customer → Name
     */
    JsonNode resolveJsonPath(JsonNode data, String path) {
        if (data == null || data.isNull() || data.isMissingNode()) {
            return null;
        }
        String normalized = path.startsWith(".") ? path.substring(1) : path;
        String[] segments = normalized.split("\\.");
        JsonNode current = data;
        for (String segment : segments) {
            if (current == null || current.isNull() || current.isMissingNode()) {
                return null;
            }
            current = current.get(segment);
        }
        return current;
    }

    private boolean isEmptyNode(JsonNode node) {
        return node == null || node.isNull() || node.isMissingNode();
    }

    private String toText(JsonNode node) {
        if (isEmptyNode(node)) return null;
        return node.asText();
    }

    private List<String> parseStringList(JsonNode arrayNode) {
        List<String> result = new ArrayList<>();
        if (arrayNode != null && arrayNode.isArray()) {
            for (JsonNode element : arrayNode) {
                if (element.isTextual()) {
                    result.add(element.asText());
                }
            }
        }
        return result;
    }

    private String getText(JsonNode node, String field) {
        if (node != null && node.has(field) && !node.get(field).isNull()) {
            return node.get(field).asText();
        }
        return "";
    }
}
