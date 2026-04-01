package vn.com.fecredit.bpm.decision.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.decision.domain.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

/**
 * Implementation of {@link DecisionService}.
 * Resolves rule definitions from the central {@code rules} table via JSONB content,
 * then evaluates them against provided inputs/context.
 */
@Service
public class DecisionServiceImpl implements DecisionService {

    private static final Logger log = LoggerFactory.getLogger(DecisionServiceImpl.class);
    private static final List<RuleStatus> ACTIVE_STATUSES = List.of(
            RuleStatus.AVAILABLE, RuleStatus.FINAL, RuleStatus.DRAFT, RuleStatus.CHECKED_IN);

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;

    public DecisionServiceImpl(RuleRepository ruleRepository, ObjectMapper objectMapper) {
        this.ruleRepository = ruleRepository;
        this.objectMapper = objectMapper;
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Decision Table Evaluation
    // ──────────────────────────────────────────────────────────────────────

    @Override
    public Object evaluateDecisionTable(String ruleName, String className, Map<String, Object> inputs) {
        Rule rule = resolveRule(ruleName, className, "Rule-Declare-DecisionTable");
        DecisionTableContent content = parseContent(rule, DecisionTableContent.class);

        var strategy = content.evaluationStrategy() != null
                ? content.evaluationStrategy() : EvaluationStrategy.FIRST_HIT;
        var rows = content.rows() != null ? content.rows() : List.<DecisionTableContent.DecisionRow>of();

        return switch (strategy) {
            case FIRST_HIT -> evaluateFirstHit(rows, content, inputs);
            case ALL_HITS -> evaluateAllHits(rows, content, inputs);
            case WEIGHTED -> evaluateWeighted(rows, content, inputs);
        };
    }

    private Object evaluateFirstHit(
            List<DecisionTableContent.DecisionRow> rows,
            DecisionTableContent content,
            Map<String, Object> inputs) {
        for (var row : rows) {
            if (!row.enabled()) continue;
            if (matchesConditions(row.conditions(), content.conditionColumns(), inputs)) {
                return extractResult(row.results(), content.resultColumns());
            }
        }
        return defaultReturn(content);
    }

    private Object evaluateAllHits(
            List<DecisionTableContent.DecisionRow> rows,
            DecisionTableContent content,
            Map<String, Object> inputs) {
        List<Object> results = new ArrayList<>();
        for (var row : rows) {
            if (!row.enabled()) continue;
            if (matchesConditions(row.conditions(), content.conditionColumns(), inputs)) {
                results.add(extractResult(row.results(), content.resultColumns()));
            }
        }
        // ALL_HITS always returns a list (empty if no match)
        return results;
    }

    private Object evaluateWeighted(
            List<DecisionTableContent.DecisionRow> rows,
            DecisionTableContent content,
            Map<String, Object> inputs) {
        BigDecimal totalWeight = BigDecimal.ZERO;
        Map<String, BigDecimal> weightedScores = new LinkedHashMap<>();

        for (var row : rows) {
            if (!row.enabled()) continue;
            if (matchesConditions(row.conditions(), content.conditionColumns(), inputs)) {
                BigDecimal weight = row.weight() != null ? row.weight() : BigDecimal.ONE;
                totalWeight = totalWeight.add(weight);

                for (var entry : row.results().entrySet()) {
                    BigDecimal val = toBigDecimal(entry.getValue());
                    BigDecimal weighted = val.multiply(weight);
                    weightedScores.merge(entry.getKey(), weighted, BigDecimal::add);
                }
            }
        }

        if (totalWeight.compareTo(BigDecimal.ZERO) == 0) {
            return defaultReturn(content);
        }

        // Normalize by total weight
        Map<String, Object> normalized = new LinkedHashMap<>();
        for (var entry : weightedScores.entrySet()) {
            normalized.put(entry.getKey(),
                    entry.getValue().divide(totalWeight, 4, RoundingMode.HALF_UP));
        }
        return normalized;
    }

    private boolean matchesConditions(
            Map<String, Object> rowConditions,
            List<DecisionTableContent.ConditionColumn> columns,
            Map<String, Object> inputs) {
        if (rowConditions == null || rowConditions.isEmpty()) return true;
        if (columns == null) return true;

        for (var col : columns) {
            Object conditionValue = rowConditions.get(col.id());
            if (conditionValue == null || "*".equals(String.valueOf(conditionValue))) continue;

            Object inputValue = resolveProperty(col.property(), inputs);
            String operator = col.operator() != null ? col.operator() : "equals";

            if (!compareValues(inputValue, String.valueOf(conditionValue), operator)) {
                return false;
            }
        }
        return true;
    }

    private Object extractResult(
            Map<String, Object> rowResults,
            List<DecisionTableContent.ResultColumn> resultColumns) {
        if (rowResults == null) return null;
        if (resultColumns != null && resultColumns.size() == 1) {
            // Single result column → return scalar
            var col = resultColumns.getFirst();
            return rowResults.get(col.id());
        }
        return rowResults;
    }

    private Object defaultReturn(DecisionTableContent content) {
        if (content.otherwiseRow() != null && content.otherwiseRow().results() != null) {
            return extractResult(content.otherwiseRow().results(), content.resultColumns());
        }
        return null;
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Decision Tree Evaluation
    // ──────────────────────────────────────────────────────────────────────

    @Override
    public Object evaluateDecisionTree(String ruleName, String className, Map<String, Object> inputs) {
        Rule rule = resolveRule(ruleName, className, "Rule-Declare-DecisionTree");
        try {
            JsonNode tree = rule.getContent();
            return evaluateTreeNode(tree, inputs);
        } catch (Exception e) {
            throw new IllegalStateException("Failed to evaluate decision tree: " + ruleName, e);
        }
    }

    private Object evaluateTreeNode(JsonNode node, Map<String, Object> inputs) {
        if (node == null) return null;

        // Leaf node — has "result"
        if (node.has("result")) {
            JsonNode result = node.get("result");
            if (result.isTextual()) return result.asText();
            if (result.isNumber()) return result.numberValue();
            if (result.isBoolean()) return result.asBoolean();
            // Handle nested result object like {"result": "APPROVED"}
            if (result.isObject() && result.has("result")) {
                return evaluateTreeNode(result, inputs);
            }
            return result.asText();
        }

        // Branch node — has "property" and "branches"
        String property = node.has("property") ? node.get("property").asText() : null;
        if (property == null || !node.has("branches")) {
            return node.has("otherwise") ? evaluateTreeNode(node.get("otherwise"), inputs) : null;
        }

        Object inputValue = resolveProperty(property, inputs);
        String inputStr = inputValue != null ? String.valueOf(inputValue) : "";

        JsonNode branches = node.get("branches");
        for (JsonNode branch : branches) {
            String operator = branch.has("operator") ? branch.get("operator").asText() : "equals";
            String value = branch.has("value") ? branch.get("value").asText() : "";

            if (compareValues(inputValue, value, operator)) {
                if (branch.has("children") && branch.get("children").isArray() && !branch.get("children").isEmpty()) {
                    return evaluateTreeNode(branch.get("children").get(0), inputs);
                }
                if (branch.has("result")) return evaluateTreeNode(branch, inputs);
                return value;
            }
        }

        // Otherwise / default
        if (node.has("otherwise")) return evaluateTreeNode(node.get("otherwise"), inputs);
        return null;
    }

    // ──────────────────────────────────────────────────────────────────────
    //  When Rule Evaluation
    // ──────────────────────────────────────────────────────────────────────

    @Override
    public boolean evaluateWhenRule(String ruleName, String className, Map<String, Object> context) {
        Rule rule = resolveRule(ruleName, className, "Rule-Obj-When");
        WhenRuleContent content = parseContent(rule, WhenRuleContent.class);

        if ("ADVANCED".equals(content.expressionType()) && content.advancedExpression() != null) {
            // SpEL evaluation placeholder — for now treat non-empty as true
            log.warn("Advanced SpEL expression not yet supported, returning true: {}",
                    content.advancedExpression());
            return true;
        }

        // SIMPLE mode: parse logicString with condition labels
        String logicString = content.logicString();
        var conditions = content.simpleConditions() != null
                ? content.simpleConditions() : List.<WhenRuleContent.SimpleCondition>of();

        if (logicString == null || logicString.isBlank()) {
            // No logic string → AND all conditions
            return conditions.stream()
                    .allMatch(c -> evaluateSimpleCondition(c, context));
        }

        // Build label → boolean map
        Map<String, Boolean> labelResults = new LinkedHashMap<>();
        for (var cond : conditions) {
            labelResults.put(cond.label(), evaluateSimpleCondition(cond, context));
        }

        return parseAndEvaluateLogicString(logicString, labelResults);
    }

    /**
     * Parse logic string like "A AND B OR C" respecting AND > OR precedence.
     * Grammar: expr = orExpr; orExpr = andExpr (OR andExpr)*; andExpr = atom (AND atom)*
     * atom = label | '(' orExpr ')'
     */
    boolean parseAndEvaluateLogicString(String logicString, Map<String, Boolean> labelResults) {
        List<String> tokens = tokenize(logicString);
        int[] pos = {0};
        return parseOrExpr(tokens, pos, labelResults);
    }

    private List<String> tokenize(String logicString) {
        List<String> tokens = new ArrayList<>();
        StringBuilder current = new StringBuilder();
        for (char c : logicString.toCharArray()) {
            if (c == '(' || c == ')') {
                if (!current.isEmpty()) {
                    tokens.add(current.toString().trim());
                    current.setLength(0);
                }
                tokens.add(String.valueOf(c));
            } else if (c == ' ') {
                if (!current.isEmpty()) {
                    tokens.add(current.toString().trim());
                    current.setLength(0);
                }
            } else {
                current.append(c);
            }
        }
        if (!current.isEmpty()) tokens.add(current.toString().trim());
        return tokens.stream().filter(t -> !t.isBlank()).toList();
    }

    private boolean parseOrExpr(List<String> tokens, int[] pos, Map<String, Boolean> labels) {
        boolean result = parseAndExpr(tokens, pos, labels);
        while (pos[0] < tokens.size() && "OR".equalsIgnoreCase(tokens.get(pos[0]))) {
            pos[0]++;
            boolean right = parseAndExpr(tokens, pos, labels);
            result = result || right;
        }
        return result;
    }

    private boolean parseAndExpr(List<String> tokens, int[] pos, Map<String, Boolean> labels) {
        boolean result = parseAtom(tokens, pos, labels);
        while (pos[0] < tokens.size() && "AND".equalsIgnoreCase(tokens.get(pos[0]))) {
            pos[0]++;
            boolean right = parseAtom(tokens, pos, labels);
            result = result && right;
        }
        return result;
    }

    private boolean parseAtom(List<String> tokens, int[] pos, Map<String, Boolean> labels) {
        if (pos[0] >= tokens.size()) return false;
        String token = tokens.get(pos[0]);
        if ("(".equals(token)) {
            pos[0]++;
            boolean result = parseOrExpr(tokens, pos, labels);
            if (pos[0] < tokens.size() && ")".equals(tokens.get(pos[0]))) {
                pos[0]++;
            }
            return result;
        }
        pos[0]++;
        return labels.getOrDefault(token, false);
    }

    private boolean evaluateSimpleCondition(WhenRuleContent.SimpleCondition cond, Map<String, Object> context) {
        Object inputValue = resolveProperty(cond.property(), context);
        String operator = cond.operator() != null ? cond.operator() : "equals";
        String compareValue = cond.value();

        if ("PROPERTY".equals(cond.valueType())) {
            Object propValue = resolveProperty(compareValue, context);
            compareValue = propValue != null ? String.valueOf(propValue) : null;
        }

        return compareValues(inputValue, compareValue, operator);
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Declare Expression Evaluation
    // ──────────────────────────────────────────────────────────────────────

    @Override
    public Object evaluateExpression(String ruleName, String className, Map<String, Object> context) {
        Rule rule = resolveRule(ruleName, className, "Rule-Declare-Expression");
        ExpressionContent content = parseContent(rule, ExpressionContent.class);

        if ("CUSTOM".equals(content.expressionType()) && content.customExpression() != null) {
            log.warn("Custom SpEL expression not yet supported: {}", content.customExpression());
            return null;
        }

        // SIMPLE mode
        var simple = content.simpleExpression();
        if (simple == null || simple.function() == null) return null;

        var strategy = content.chainingStrategy() != null
                ? content.chainingStrategy() : ChainingStrategy.FORWARD_CHAINING;

        List<Object> sourceValues = resolveSourceProperties(simple.sourceProperties(), context, strategy);

        return computeFunction(simple.function(), sourceValues);
    }

    private List<Object> resolveSourceProperties(
            List<String> sourceProperties,
            Map<String, Object> context,
            ChainingStrategy strategy) {
        if (sourceProperties == null) return List.of();

        // Both strategies resolve properties from context.
        // BACKWARD_CHAINING would lazily resolve — simplified here as eager.
        List<Object> values = new ArrayList<>();
        for (String prop : sourceProperties) {
            Object val = resolveProperty(prop, context);
            if (val != null) values.add(val);
        }
        return values;
    }

    private Object computeFunction(String function, List<Object> values) {
        if (values.isEmpty()) return null;

        return switch (function.toUpperCase()) {
            case "SUM" -> values.stream()
                    .map(this::toBigDecimal)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            case "AVERAGE" -> {
                BigDecimal sum = values.stream()
                        .map(this::toBigDecimal)
                        .reduce(BigDecimal.ZERO, BigDecimal::add);
                yield sum.divide(BigDecimal.valueOf(values.size()), 4, RoundingMode.HALF_UP);
            }
            case "COUNT" -> values.size();
            case "MAX" -> values.stream()
                    .map(this::toBigDecimal)
                    .max(BigDecimal::compareTo)
                    .orElse(null);
            case "MIN" -> values.stream()
                    .map(this::toBigDecimal)
                    .min(BigDecimal::compareTo)
                    .orElse(null);
            case "CONCAT" -> {
                StringBuilder sb = new StringBuilder();
                values.forEach(v -> sb.append(String.valueOf(v)));
                yield sb.toString();
            }
            case "SUBTRACT" -> {
                if (values.size() < 2) yield toBigDecimal(values.getFirst());
                yield toBigDecimal(values.get(0)).subtract(toBigDecimal(values.get(1)));
            }
            case "MULTIPLY" -> values.stream()
                    .map(this::toBigDecimal)
                    .reduce(BigDecimal.ONE, BigDecimal::multiply);
            case "DIVIDE" -> {
                if (values.size() < 2) yield toBigDecimal(values.getFirst());
                BigDecimal divisor = toBigDecimal(values.get(1));
                if (divisor.compareTo(BigDecimal.ZERO) == 0) yield null;
                yield toBigDecimal(values.get(0)).divide(divisor, 4, RoundingMode.HALF_UP);
            }
            default -> {
                log.warn("Unknown expression function: {}", function);
                yield null;
            }
        };
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Map Value Evaluation
    // ──────────────────────────────────────────────────────────────────────

    @Override
    public Object evaluateMapValue(String ruleName, String className, String rowKey, String colKey) {
        Rule rule = resolveRule(ruleName, className, "Rule-Declare-MapValue");
        MapValueContent content = parseContent(rule, MapValueContent.class);

        var entries = content.entries() != null ? content.entries() : List.<MapValueContent.MapEntry>of();
        boolean caseSensitive = content.caseSensitive();

        if (colKey == null) {
            // 1D lookup: match by key
            for (var entry : entries) {
                if (keysMatch(entry.key(), rowKey, caseSensitive)) {
                    return entry.value();
                }
            }
        } else {
            // 2D lookup: composite key "rowKey:colKey"
            String compositeKey = rowKey + ":" + colKey;
            for (var entry : entries) {
                if (keysMatch(entry.key(), compositeKey, caseSensitive)) {
                    return entry.value();
                }
            }
            // Fallback: try rowKey match with label as colKey
            for (var entry : entries) {
                if (keysMatch(entry.key(), rowKey, caseSensitive)
                        && entry.label() != null
                        && keysMatch(entry.label(), colKey, caseSensitive)) {
                    return entry.value();
                }
            }
        }

        return content.defaultValue();
    }

    private boolean keysMatch(String a, String b, boolean caseSensitive) {
        if (a == null || b == null) return false;
        return caseSensitive ? a.equals(b) : a.equalsIgnoreCase(b);
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Shared Helpers
    // ──────────────────────────────────────────────────────────────────────

    /**
     * Resolve a rule from the central rules table by name, className, and ruleType.
     * Walks the pattern inheritance chain: Work-Cover-Loan → Work-Cover → Work → @baseclass.
     */
    private Rule resolveRule(String ruleName, String className, String ruleType) {
        String effectiveClass = (className != null && !className.isBlank()) ? className : "@baseclass";
        List<String> classChain = buildPatternInheritanceChain(effectiveClass);
        for (String cls : classChain) {
            List<Rule> candidates = ruleRepository.findForResolutionNoTenant(
                    ruleType, ruleName, cls, ACTIVE_STATUSES);
            if (!candidates.isEmpty()) {
                return candidates.getFirst(); // Already ordered by version DESC
            }
        }
        // Fallback: try to find by name only (any appliesTo)
        var fallback = ruleRepository.findByRuleType(ruleType).stream()
                .filter(r -> r.getName().equals(ruleName) && ACTIVE_STATUSES.contains(r.getStatus()))
                .findFirst();
        if (fallback.isPresent()) return fallback.get();

        throw new IllegalArgumentException(
                "Rule not found: %s [type=%s, class=%s]".formatted(ruleName, ruleType, className));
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

    private <T> T parseContent(Rule rule, Class<T> type) {
        try {
            return objectMapper.treeToValue(rule.getContent(), type);
        } catch (Exception e) {
            throw new IllegalStateException(
                    "Failed to parse rule content for %s as %s".formatted(rule.getName(), type.getSimpleName()), e);
        }
    }

    /**
     * Resolve a Pega-style property reference (e.g. ".Amount", ".Customer.Name")
     * from a flat or nested map.
     */
    private Object resolveProperty(String property, Map<String, Object> data) {
        if (property == null || property.isEmpty() || data == null) return null;
        String path = property.startsWith(".") ? property.substring(1) : property;
        String[] parts = path.split("\\.");
        Object current = data;
        for (String part : parts) {
            if (current instanceof Map<?, ?> map) {
                current = map.get(part);
            } else {
                return null;
            }
        }
        return current;
    }

    private boolean compareValues(Object inputValue, String ruleValue, String operator) {
        if (inputValue == null && ruleValue == null) return true;
        if (inputValue == null) return "isEmpty".equals(operator);
        if (ruleValue == null) return "isNotEmpty".equals(operator);

        String inputStr = String.valueOf(inputValue);

        return switch (operator) {
            case "equals", "equal", "=" -> inputStr.equals(ruleValue);
            case "notEquals", "notEqual", "!=" -> !inputStr.equals(ruleValue);
            case "greaterThan", ">" -> toDouble(inputStr) > toDouble(ruleValue);
            case "greaterThanOrEqual", ">=" -> toDouble(inputStr) >= toDouble(ruleValue);
            case "lessThan", "<" -> toDouble(inputStr) < toDouble(ruleValue);
            case "lessThanOrEqual", "<=" -> toDouble(inputStr) <= toDouble(ruleValue);
            case "contains" -> inputStr.contains(ruleValue);
            case "startsWith" -> inputStr.startsWith(ruleValue);
            case "endsWith" -> inputStr.endsWith(ruleValue);
            case "isEmpty" -> inputStr.isEmpty();
            case "isNotEmpty" -> !inputStr.isEmpty();
            case "in" -> Arrays.asList(ruleValue.split(",")).contains(inputStr);
            default -> inputStr.equals(ruleValue);
        };
    }

    private double toDouble(String value) {
        try { return Double.parseDouble(value); }
        catch (NumberFormatException e) { return 0.0; }
    }

    private BigDecimal toBigDecimal(Object value) {
        if (value instanceof BigDecimal bd) return bd;
        if (value instanceof Number n) return BigDecimal.valueOf(n.doubleValue());
        try { return new BigDecimal(String.valueOf(value)); }
        catch (Exception e) { return BigDecimal.ZERO; }
    }
}
