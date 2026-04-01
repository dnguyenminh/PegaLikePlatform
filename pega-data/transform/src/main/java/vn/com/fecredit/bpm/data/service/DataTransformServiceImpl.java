package vn.com.fecredit.bpm.data.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.command.*;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.util.*;

/**
 * Implementation of {@link DataTransformService}.
 * <p>
 * Resolves Data Transform definitions from the central {@code rules} table
 * (rule_type = "Rule-Declare-Expressions"), then executes actions sequentially
 * on the target page (JsonNode).
 * <p>
 * Supports nested Data Transforms via {@link DataTransformAction.ApplyDataTransformAction}
 * with circular reference detection using a visited set and max depth limit.
 */
@Service
public class DataTransformServiceImpl implements DataTransformService {

    private static final Logger log = LoggerFactory.getLogger(DataTransformServiceImpl.class);
    private static final String RULE_TYPE = "Rule-Declare-Expressions";
    private static final List<RuleStatus> ACTIVE_STATUSES = List.of(RuleStatus.AVAILABLE, RuleStatus.FINAL);
    private static final int MAX_NESTING_DEPTH = 10;

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;
    private final RuleCommandExecutor commandExecutor;

    public DataTransformServiceImpl(RuleRepository ruleRepository, ObjectMapper objectMapper,
                                     @org.springframework.lang.Nullable @org.springframework.context.annotation.Lazy RuleCommandExecutor commandExecutor) {
        this.ruleRepository = ruleRepository;
        this.objectMapper = objectMapper;
        this.commandExecutor = commandExecutor;
    }

    @Override
    public JsonNode execute(String name, String className, JsonNode sourcePage, JsonNode targetPage) {
        return executeWithDepthTracking(name, className, sourcePage, targetPage, new LinkedHashSet<>(), 0);
    }

    // ── Core execution with circular reference detection ─────────────────

    JsonNode executeWithDepthTracking(String name, String className,
                                      JsonNode sourcePage, JsonNode targetPage,
                                      Set<String> visited, int depth) {
        if (depth > MAX_NESTING_DEPTH) {
            throw new IllegalStateException(
                    "Data Transform nesting depth exceeded maximum of %d. Chain: %s → %s"
                            .formatted(MAX_NESTING_DEPTH, visited, name));
        }

        String transformKey = name + ":" + className;
        if (visited.contains(transformKey)) {
            throw new IllegalStateException(
                    "Circular Data Transform reference detected: %s. Chain: %s"
                            .formatted(name, visited));
        }

        visited.add(transformKey);

        try {
            DataTransformDefinition definition = resolveDefinition(name, className);
            ObjectNode target = ensureObjectNode(targetPage);

            for (DataTransformAction action : definition.actions()) {
                executeAction(action, sourcePage, target, className, visited, depth);
            }

            log.debug("Data Transform executed: {} [class={}, actions={}]",
                    name, className, definition.actions().size());
            return target;
        } finally {
            visited.remove(transformKey);
        }
    }

    // ── Action dispatch using pattern matching ──────────────────────────

    private void executeAction(DataTransformAction action, JsonNode sourcePage,
                               ObjectNode target, String className,
                               Set<String> visited, int depth) {
        switch (action) {
            case DataTransformAction.SetAction set ->
                    executeSet(set, sourcePage, target);
            case DataTransformAction.AppendAction append ->
                    executeAppend(append, sourcePage, target);
            case DataTransformAction.RemoveAction remove ->
                    executeRemove(remove, target);
            case DataTransformAction.ApplyDataTransformAction apply ->
                    executeApplyDataTransform(apply, sourcePage, target, className, visited, depth);
        }
    }

    // ── SET action ──────────────────────────────────────────────────────

    private void executeSet(DataTransformAction.SetAction action,
                            JsonNode sourcePage, ObjectNode target) {
        String targetPath = action.targetProperty();
        Object resolvedValue = resolveSourceValue(action.sourceExpression(), action.sourceType(), sourcePage);
        setProperty(target, targetPath, resolvedValue);
    }

    // ── APPEND action ───────────────────────────────────────────────────

    private void executeAppend(DataTransformAction.AppendAction action,
                               JsonNode sourcePage, ObjectNode target) {
        String targetPath = action.targetProperty();
        Object resolvedValue = resolveSourceValue(action.sourceExpression(), SourceType.PROPERTY, sourcePage);

        String[] segments = parsePropertyPath(targetPath);
        ObjectNode parent = navigateToParent(target, segments);
        String fieldName = segments[segments.length - 1];

        JsonNode existing = parent.get(fieldName);
        ArrayNode array;
        if (existing != null && existing.isArray()) {
            array = (ArrayNode) existing;
        } else {
            array = objectMapper.createArrayNode();
            parent.set(fieldName, array);
        }

        array.add(toJsonNode(resolvedValue));
    }

    // ── REMOVE action ───────────────────────────────────────────────────

    private void executeRemove(DataTransformAction.RemoveAction action, ObjectNode target) {
        String targetPath = action.targetProperty();
        String[] segments = parsePropertyPath(targetPath);
        ObjectNode parent = navigateToParent(target, segments);
        String fieldName = segments[segments.length - 1];
        parent.remove(fieldName);
    }

    // ── APPLY-DATA-TRANSFORM action (nested) ────────────────────────────

    private void executeApplyDataTransform(DataTransformAction.ApplyDataTransformAction action,
                                           JsonNode sourcePage, ObjectNode target,
                                           String className, Set<String> visited, int depth) {
        if (commandExecutor != null) {
            var cmd = new InvokeDataTransformCommand(
                    action.dataTransformName(), className, null, null);
            var ctx = new ExecutionContext(null, null, null, target);
            var result = commandExecutor.execute(cmd, ctx);
            if (!result.isSuccess()) {
                log.warn("[DT] Nested DT via Command failed: {}", action.dataTransformName());
            }
        } else {
            // Fallback: direct recursive execution
            executeWithDepthTracking(action.dataTransformName(), className,
                    sourcePage, target, visited, depth + 1);
        }
    }

    // ── Source value resolution ─────────────────────────────────────────

    Object resolveSourceValue(String sourceExpression, SourceType sourceType, JsonNode sourcePage) {
        return switch (sourceType) {
            case LITERAL -> sourceExpression;
            case PROPERTY -> resolveProperty(sourceExpression, sourcePage);
            case EXPRESSION -> evaluateExpression(sourceExpression, sourcePage);
        };
    }

    // ── Property resolution (dot-notation) ──────────────────────────────

    Object resolveProperty(String propertyPath, JsonNode page) {
        if (page == null || page.isNull() || page.isMissingNode()) {
            return null;
        }

        String[] segments = parsePropertyPath(propertyPath);
        JsonNode current = page;

        for (String segment : segments) {
            if (current == null || current.isNull() || current.isMissingNode()) {
                return null;
            }
            current = current.get(segment);
        }

        if (current == null || current.isNull() || current.isMissingNode()) {
            return null;
        }

        // Unwrap primitive JsonNode values
        if (current.isTextual()) return current.asText();
        if (current.isNumber()) return current.numberValue();
        if (current.isBoolean()) return current.asBoolean();
        return current; // Return JsonNode for complex types
    }

    // ── Expression evaluation (simple stub) ─────────────────────────────

    private Object evaluateExpression(String expression, JsonNode sourcePage) {
        // Simple expression support: property references within expressions
        // For now, treat as property reference if starts with "."
        if (expression != null && expression.startsWith(".")) {
            return resolveProperty(expression, sourcePage);
        }
        return expression;
    }

    // ── Property path helpers ───────────────────────────────────────────

    /**
     * Parse a dot-notation property path into segments.
     * Leading dot is stripped: ".Customer.Name" → ["Customer", "Name"]
     */
    String[] parsePropertyPath(String path) {
        if (path == null || path.isBlank()) {
            throw new IllegalArgumentException("Property path must not be blank");
        }
        String normalized = path.startsWith(".") ? path.substring(1) : path;
        if (normalized.isBlank()) {
            throw new IllegalArgumentException("Property path must not be blank after stripping leading dot");
        }
        return normalized.split("\\.");
    }

    /**
     * Set a value at a dot-notation path, creating intermediate ObjectNodes as needed.
     */
    void setProperty(ObjectNode target, String path, Object value) {
        String[] segments = parsePropertyPath(path);
        ObjectNode parent = navigateToParent(target, segments);
        String fieldName = segments[segments.length - 1];
        parent.set(fieldName, toJsonNode(value));
    }

    /**
     * Navigate to the parent ObjectNode for the last segment, creating intermediates.
     */
    private ObjectNode navigateToParent(ObjectNode root, String[] segments) {
        ObjectNode current = root;
        for (int i = 0; i < segments.length - 1; i++) {
            JsonNode child = current.get(segments[i]);
            if (child == null || !child.isObject()) {
                ObjectNode newNode = objectMapper.createObjectNode();
                current.set(segments[i], newNode);
                current = newNode;
            } else {
                current = (ObjectNode) child;
            }
        }
        return current;
    }

    /**
     * Convert a Java value to a JsonNode.
     */
    JsonNode toJsonNode(Object value) {
        if (value == null) {
            return objectMapper.nullNode();
        }
        if (value instanceof JsonNode jn) {
            return jn.deepCopy();
        }
        if (value instanceof String s) {
            return objectMapper.getNodeFactory().textNode(s);
        }
        if (value instanceof Number n) {
            if (n instanceof Integer i) return objectMapper.getNodeFactory().numberNode(i);
            if (n instanceof Long l) return objectMapper.getNodeFactory().numberNode(l);
            if (n instanceof Double d) return objectMapper.getNodeFactory().numberNode(d);
            return objectMapper.getNodeFactory().numberNode(n.doubleValue());
        }
        if (value instanceof Boolean b) {
            return objectMapper.getNodeFactory().booleanNode(b);
        }
        return objectMapper.valueToTree(value);
    }

    // ── ObjectNode helper ───────────────────────────────────────────────

    private ObjectNode ensureObjectNode(JsonNode node) {
        if (node == null || node.isNull() || node.isMissingNode()) {
            return objectMapper.createObjectNode();
        }
        if (node.isObject()) {
            return (ObjectNode) node;
        }
        throw new IllegalArgumentException("Target page must be an ObjectNode, got: " + node.getNodeType());
    }

    // ── Rule resolution ─────────────────────────────────────────────────

    DataTransformDefinition resolveDefinition(String name, String className) {
        Rule rule = resolveRule(name, className);
        return parseDefinition(rule);
    }

    private Rule resolveRule(String name, String className) {
        List<String> classChain = buildPatternInheritanceChain(className);
        for (String cls : classChain) {
            List<Rule> candidates = ruleRepository.findForResolutionNoTenant(
                    RULE_TYPE, name, cls, ACTIVE_STATUSES);
            if (!candidates.isEmpty()) {
                return candidates.getFirst();
            }
        }
        throw new IllegalArgumentException(
                "Data Transform not found: %s [class=%s]".formatted(name, className));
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

    DataTransformDefinition parseDefinition(Rule rule) {
        JsonNode content = rule.getContent();
        List<DataTransformAction> actions = new ArrayList<>();

        JsonNode actionsNode = content.get("actions");
        if (actionsNode != null && actionsNode.isArray()) {
            for (JsonNode actionNode : actionsNode) {
                DataTransformAction action = parseAction(actionNode);
                if (action != null) {
                    actions.add(action);
                }
            }
        }

        return new DataTransformDefinition(rule.getName(), rule.getAppliesTo(), actions);
    }

    private DataTransformAction parseAction(JsonNode actionNode) {
        String type = actionNode.has("type") ? actionNode.get("type").asText() : "";

        return switch (type.toUpperCase()) {
            case "SET" -> new DataTransformAction.SetAction(
                    getText(actionNode, "target"),
                    getText(actionNode, "sourceValue"),
                    parseSourceType(getText(actionNode, "sourceType"))
            );
            case "APPEND" -> new DataTransformAction.AppendAction(
                    getText(actionNode, "target"),
                    getText(actionNode, "sourceValue")
            );
            case "REMOVE" -> new DataTransformAction.RemoveAction(
                    getText(actionNode, "target")
            );
            case "APPLY_DATA_TRANSFORM" -> new DataTransformAction.ApplyDataTransformAction(
                    getText(actionNode, "dataTransformRef")
            );
            default -> {
                log.warn("Unknown Data Transform action type: {}", type);
                yield null;
            }
        };
    }

    private SourceType parseSourceType(String value) {
        if (value == null || value.isBlank()) {
            return SourceType.LITERAL;
        }
        try {
            return SourceType.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            return SourceType.LITERAL;
        }
    }

    private String getText(JsonNode node, String field) {
        if (node.has(field) && !node.get(field).isNull()) {
            return node.get(field).asText();
        }
        return "";
    }
}
