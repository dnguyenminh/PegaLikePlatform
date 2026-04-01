package vn.com.fecredit.bpm.data.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.lang.Nullable;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.command.*;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * Implementation of {@link DeclarativeRuleService}.
 * Resolves declarative rules from the rules table and evaluates them.
 */
@Service
public class DeclarativeRuleServiceImpl implements DeclarativeRuleService {

    private static final Logger log = LoggerFactory.getLogger(DeclarativeRuleServiceImpl.class);

    private static final String TRIGGER_RULE_TYPE = "Rule-Declare-Trigger";
    private static final String ONCHANGE_RULE_TYPE = "Rule-Declare-Onchange";
    private static final String INDEX_RULE_TYPE = "Rule-Declare-Index";
    private static final List<RuleStatus> ACTIVE_STATUSES = List.of(RuleStatus.AVAILABLE, RuleStatus.FINAL);

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;
    private final RuleCommandExecutor commandExecutor;

    public DeclarativeRuleServiceImpl(RuleRepository ruleRepository, ObjectMapper objectMapper,
                                      @Nullable @org.springframework.context.annotation.Lazy RuleCommandExecutor commandExecutor) {
        this.ruleRepository = ruleRepository;
        this.objectMapper = objectMapper;
        this.commandExecutor = commandExecutor;
    }

    // ── OnChange: compare old vs new JsonNode to detect changed properties ──

    @Override
    public List<String> evaluateOnChange(String className, JsonNode oldData, JsonNode newData) {
        List<Rule> onChangeRules = resolveRulesForClass(ONCHANGE_RULE_TYPE, className);
        List<String> triggeredActivities = new ArrayList<>();

        for (Rule rule : onChangeRules) {
            DeclarativeRule.OnChangeRule onChangeRule = parseOnChangeRule(rule);
            if (hasWatchedPropertyChanged(onChangeRule.watchedProperties(), oldData, newData)) {
                triggeredActivities.add(onChangeRule.targetActivity());
                log.debug("OnChange triggered: {} → activity={} [class={}]",
                        onChangeRule.name(), onChangeRule.targetActivity(), className);
            }
        }

        return triggeredActivities;
    }

    // ── Trigger: execute associated activity when conditions match ──────────

    @Override
    public void executeTriggers(String className, TriggerTiming timing, JsonNode entityData) {
        List<Rule> triggerRules = resolveRulesForClass(TRIGGER_RULE_TYPE, className);

        for (Rule rule : triggerRules) {
            DeclarativeRule.TriggerRule triggerRule = parseTriggerRule(rule);
            if (triggerRule.triggerTiming() == timing && evaluateConditions(triggerRule.conditions(), entityData)) {
                log.info("Trigger fired: {} [class={}, timing={}, activity={}]",
                        triggerRule.name(), className, timing, triggerRule.targetActivity());
                dispatchTriggerAction(triggerRule, className, entityData);
            }
        }
    }

    private void dispatchTriggerAction(DeclarativeRule.TriggerRule trigger, String className, JsonNode entityData) {
        String actionType = trigger.actionType();
        String actionRule = trigger.targetActivity();
        if (actionRule.isEmpty()) return;

        ObjectNode clipboard = entityData instanceof ObjectNode on ? on
                : objectMapper.createObjectNode().set("data", entityData);
        var ctx = new ExecutionContext(null, null, null, clipboard);

        if ("DATA_TRANSFORM".equalsIgnoreCase(actionType)) {
            if (commandExecutor != null) {
                var cmd = new InvokeDataTransformCommand(actionRule, className, null, null);
                var result = commandExecutor.execute(cmd, ctx);
                if (!result.isSuccess()) {
                    log.warn("[Trigger] DataTransform via Command failed: {} [trigger={}]", actionRule, trigger.name());
                }
            } else {
                log.debug("[Trigger] No commandExecutor — skipping DataTransform: {}", actionRule);
            }
        } else {
            // Default: treat as Activity
            if (commandExecutor != null) {
                var cmd = new InvokeActivityCommand(actionRule, className, Map.of(), false);
                var result = commandExecutor.execute(cmd, ctx);
                if (!result.isSuccess()) {
                    log.warn("[Trigger] Activity via Command failed: {} [trigger={}]", actionRule, trigger.name());
                }
            } else {
                log.debug("[Trigger] No commandExecutor — skipping Activity: {}", actionRule);
            }
        }
    }

    // ── Index: stub implementation for index maintenance ────────────────────

    @Override
    public void rebuildIndex(String className, String sourceProperty) {
        List<Rule> indexRules = resolveRulesForClass(INDEX_RULE_TYPE, className);

        for (Rule rule : indexRules) {
            DeclarativeRule.IndexRule indexRule = parseIndexRule(rule);
            if (indexRule.sourceProperty().equals(sourceProperty)) {
                log.info("Index rebuild requested: {} [class={}, source={}, target={}.{}]",
                        indexRule.name(), className, sourceProperty,
                        indexRule.targetClass(), indexRule.targetProperty());
                // Actual index rebuild is a DB operation — stub for now
            }
        }
    }

    // ── Change detection ────────────────────────────────────────────────────

    /**
     * Check if any of the watched properties have changed between old and new data.
     */
    boolean hasWatchedPropertyChanged(List<String> watchedProperties, JsonNode oldData, JsonNode newData) {
        for (String propertyPath : watchedProperties) {
            JsonNode oldValue = resolveJsonPath(oldData, propertyPath);
            JsonNode newValue = resolveJsonPath(newData, propertyPath);

            if (!jsonNodesEqual(oldValue, newValue)) {
                return true;
            }
        }
        return false;
    }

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

    /**
     * Compare two JsonNode values for equality, treating null/missing as equal.
     */
    boolean jsonNodesEqual(JsonNode a, JsonNode b) {
        boolean aEmpty = (a == null || a.isNull() || a.isMissingNode());
        boolean bEmpty = (b == null || b.isNull() || b.isMissingNode());
        if (aEmpty && bEmpty) return true;
        if (aEmpty || bEmpty) return false;
        return a.equals(b);
    }

    // ── Condition evaluation ────────────────────────────────────────────────

    /**
     * Evaluate all conditions against entity data. All conditions must be true.
     * A condition is a simple property path that must exist and be truthy in the entity data.
     * Empty conditions list means unconditional (always true).
     */
    boolean evaluateConditions(List<String> conditions, JsonNode entityData) {
        if (conditions == null || conditions.isEmpty()) {
            return true;
        }
        for (String condition : conditions) {
            JsonNode value = resolveJsonPath(entityData, condition);
            if (!isTruthy(value)) {
                return false;
            }
        }
        return true;
    }

    /**
     * Check if a JsonNode value is "truthy" (non-null, non-false, non-empty).
     */
    boolean isTruthy(JsonNode value) {
        if (value == null || value.isNull() || value.isMissingNode()) return false;
        if (value.isBoolean()) return value.asBoolean();
        if (value.isTextual()) return !value.asText().isEmpty();
        if (value.isNumber()) return value.asDouble() != 0.0;
        if (value.isArray()) return !value.isEmpty();
        if (value.isObject()) return value.size() > 0;
        return true;
    }

    // ── Rule resolution ─────────────────────────────────────────────────────

    List<Rule> resolveRulesForClass(String ruleType, String className) {
        List<String> classChain = buildPatternInheritanceChain(className);
        List<Rule> allRules = new ArrayList<>();
        for (String cls : classChain) {
            List<Rule> rules = ruleRepository.findAllForResolution(ruleType, cls, ACTIVE_STATUSES);
            allRules.addAll(rules);
        }
        return allRules;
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

    // ── Rule parsing ────────────────────────────────────────────────────────

    DeclarativeRule.TriggerRule parseTriggerRule(Rule rule) {
        JsonNode content = rule.getContent();
        String name = rule.getName();
        String appliesTo = rule.getAppliesTo();
        TriggerTiming timing = parseTriggerTiming(getText(content, "triggerTiming"));
        String actionType = getText(content, "actionType");
        String targetActivity = getText(content, "targetActivity");
        if (targetActivity.isEmpty()) {
            targetActivity = getText(content, "actionRule");
        }
        List<String> conditions = parseStringList(content.get("conditions"));

        return new DeclarativeRule.TriggerRule(name, appliesTo, timing, actionType, targetActivity, conditions);
    }

    DeclarativeRule.OnChangeRule parseOnChangeRule(Rule rule) {
        JsonNode content = rule.getContent();
        String name = rule.getName();
        String appliesTo = rule.getAppliesTo();
        List<String> watchedProperties = parseStringList(content.get("watchedProperties"));
        String targetActivity = getText(content, "targetActivity");

        return new DeclarativeRule.OnChangeRule(name, appliesTo, watchedProperties, targetActivity);
    }

    DeclarativeRule.IndexRule parseIndexRule(Rule rule) {
        JsonNode content = rule.getContent();
        String name = rule.getName();
        String appliesTo = rule.getAppliesTo();
        String sourceProperty = getText(content, "sourceProperty");
        String targetClass = getText(content, "targetClass");
        String targetProperty = getText(content, "targetProperty");

        return new DeclarativeRule.IndexRule(name, appliesTo, sourceProperty, targetClass, targetProperty);
    }

    // ── Helpers ─────────────────────────────────────────────────────────────

    private TriggerTiming parseTriggerTiming(String value) {
        if (value == null || value.isBlank()) {
            return TriggerTiming.AFTER_SAVE;
        }
        try {
            return TriggerTiming.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            return TriggerTiming.AFTER_SAVE;
        }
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
