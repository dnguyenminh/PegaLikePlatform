---
name: business-rules-engine
description: Expert skill for building a Business Rules Engine (BRE) mirroring Pega Infinity 25's Decision Tables, Decision Trees, When Rules, Map Values, and Declare Expressions.
version: "1.0"
tags: [core-engine, rules, decision, pega-clone]
---

# Business Rules Engine (BRE) Skill

This skill enables the AI agent to build a **Business Rules Engine** replicating **Pega Infinity '25** decision logic capabilities including Decision Tables, Decision Trees, When Rules, Map Values, Declare Expressions, and Constraints.

## 1. Rule Types (Pega Mapping)

| Pega Rule Type | Our Implementation | Description |
|---|---|---|
| Decision Table | `DecisionTableRule` | Matrix of conditions → actions |
| Decision Tree | `DecisionTreeRule` | Hierarchical if-then-else logic |
| When Rule | `WhenRule` | Boolean condition expression |
| Map Value | `MapValueRule` | Key-value lookup table |
| Declare Expression | `DeclareExpression` | Auto-computed property value |
| Declare OnChange | `DeclareOnChange` | Trigger when property changes |
| Declare Constraint | `DeclareConstraint` | Validation constraint on data |
| Declare Index | `DeclareIndex` | Performance optimization index |
| Data Transform | `DataTransform` | Data mapping/transformation |
| Activity | `Activity` | Procedural step-by-step logic |

## 2. Decision Table Schema

```java
public record DecisionTableRule(
    String id,
    String name,
    String rulesetName,
    String rulesetVersion,
    String appliesTo,
    String purpose,
    List<ConditionColumn> conditions,
    List<ActionColumn> actions,
    List<DecisionRow> rows,
    EvaluationType evaluationType,   // FIRST_HIT | ALL_HITS | WEIGHTED
    String otherwiseAction           // Default if no row matches
) {}

public record ConditionColumn(
    String propertyRef,              // e.g., ".Income"
    String operator,                 // "=", ">", "<", "BETWEEN", "IN"
    String label
) {}

public record ActionColumn(
    String propertyRef,              // e.g., ".RiskCategory"
    String label
) {}

public record DecisionRow(
    int priority,
    List<String> conditionValues,    // Values for each condition column
    List<String> actionValues,       // Values for each action column
    boolean enabled
) {}

public enum EvaluationType { FIRST_HIT, ALL_HITS, WEIGHTED }
```

## 3. Decision Tree Schema

```java
public record DecisionTreeRule(
    String id,
    String name,
    String rulesetName,
    String rulesetVersion,
    String appliesTo,
    TreeNode rootNode
) {}

public sealed interface TreeNode permits BranchNode, LeafNode {
    String id();
}

public record BranchNode(
    String id,
    String propertyRef,
    String operator,
    List<TreeBranch> branches
) implements TreeNode {}

public record TreeBranch(
    String value,
    String label,
    TreeNode childNode
) {}

public record LeafNode(
    String id,
    Map<String, String> returnValues
) implements TreeNode {}
```

## 4. When Rule (Condition) Schema

```java
public record WhenRule(
    String id,
    String name,
    String rulesetName,
    String rulesetVersion,
    String appliesTo,
    WhenExpression expression
) {}

public sealed interface WhenExpression permits
    SimpleCondition, CompoundCondition, ExistsCondition {
    
    record SimpleCondition(
        String propertyRef,
        String operator,     // "=", "!=", ">", "<", ">=", "<=", "IS_BLANK", "IS_NOT_BLANK"
        String value
    ) implements WhenExpression {}
    
    record CompoundCondition(
        LogicOperator operator,  // AND, OR, NOT
        List<WhenExpression> children
    ) implements WhenExpression {}
    
    record ExistsCondition(
        String pageListRef,
        WhenExpression innerCondition
    ) implements WhenExpression {}
}

public enum LogicOperator { AND, OR, NOT }
```

## 5. Data Transform Schema

```java
public record DataTransform(
    String id,
    String name,
    String rulesetName,
    String rulesetVersion,
    String appliesTo,
    String sourceClass,
    String targetClass,
    List<TransformAction> actions,
    boolean isCallSuperclass        // Invoke parent class transform first
) {}

public sealed interface TransformAction permits
    SetAction, AppendAction, RemoveAction, ApplyDataTransformAction, 
    UpdatePageAction, ForEachAction, ConditionalAction {
    
    record SetAction(
        String target,
        TransformSource source
    ) implements TransformAction {}
    
    record AppendAction(
        String targetPageList,
        String sourcePageList,
        Map<String, TransformSource> mappings
    ) implements TransformAction {}
    
    record RemoveAction(String target) implements TransformAction {}
    
    record ApplyDataTransformAction(
        String dataTransformName
    ) implements TransformAction {}
    
    record UpdatePageAction(
        String pageName,
        List<TransformAction> innerActions
    ) implements TransformAction {}
    
    record ForEachAction(
        String pageListRef,
        List<TransformAction> iterationActions
    ) implements TransformAction {}
    
    record ConditionalAction(
        String whenRuleName,
        List<TransformAction> trueActions,
        List<TransformAction> falseActions
    ) implements TransformAction {}
}

public sealed interface TransformSource permits
    ConstantSource, PropertySource, ExpressionSource {
    record ConstantSource(String value) implements TransformSource {}
    record PropertySource(String propertyRef) implements TransformSource {}
    record ExpressionSource(String expression) implements TransformSource {}
}
```

## 6. Activity (Procedural Logic) Schema

```java
public record Activity(
    String id,
    String name,
    String rulesetName,
    String rulesetVersion,
    String appliesTo,
    List<ActivityStep> steps,
    List<ActivityParameter> parameters
) {}

public record ActivityStep(
    int stepNumber,
    String method,                    // e.g., "Property-Set", "Call", "Java"
    String methodPage,               // Page context
    Map<String, String> parameters,
    String whenCondition,            // Skip step when false
    boolean continueOnError,
    String label,
    String description
) {}

public record ActivityParameter(
    String name,
    String type,
    String direction,                // "IN" | "OUT" | "IN_OUT"
    boolean required,
    String defaultValue
) {}
```

## 7. Declare Rules (Reactive/Declarative Logic)

```java
// Auto-computed property
public record DeclareExpression(
    String id,
    String propertyRef,              // Property being computed
    String expression,               // Computation expression
    String changeTrackingLevel       // "IMMEDIATE" | "DEFERRED"
) {}

// Trigger on property change
public record DeclareOnChange(
    String id,
    String monitoredProperty,
    String activityToRun,
    String whenCondition
) {}

// Validation constraint
public record DeclareConstraint(
    String id,
    String propertyRef,
    String constraintType,           // "REQUIRED" | "RANGE" | "CUSTOM"
    String expression,
    String errorMessage
) {}
```

## 8. Rule Resolution Algorithm

Pega-like rule resolution follows the **Situational Layer Cake**:

```
Resolution Priority (highest to lowest):
1. Circumstance-qualified rule (most specific)
2. Organization-specific rule
3. Division-specific rule  
4. Application-specific rule
5. Framework-level rule (most general)

Within same level, highest Ruleset Version wins.
```

```java
public record RuleResolutionContext(
    String operatorId,
    String applicationName,
    String organizationName,
    String divisionName,
    List<RulesetVersion> availableRulesets,
    Map<String, String> circumstances
) {}

// Rule Resolution: Find best-matching rule
public <T extends BaseRule> T resolveRule(
    String ruleName, 
    Class<T> ruleType, 
    RuleResolutionContext context
) {
    return ruleRepository.findAll(ruleName, ruleType)
        .stream()
        .filter(r -> isAccessible(r, context))
        .sorted(byCircumstance().thenBy(byRulesetVersion()))
        .findFirst()
        .orElseThrow(() -> new RuleNotFoundException(ruleName));
}
```

## 9. REST API Contract

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/rules/decision-tables` | Create/update decision table |
| POST | `/api/v1/rules/decision-tables/{id}/evaluate` | Evaluate against input |
| POST | `/api/v1/rules/decision-trees` | Create/update decision tree |
| POST | `/api/v1/rules/decision-trees/{id}/evaluate` | Evaluate against input |
| POST | `/api/v1/rules/when` | Create/update when rule |
| POST | `/api/v1/rules/when/{id}/evaluate` | Evaluate when rule |
| POST | `/api/v1/rules/data-transforms` | Create/update data transform |
| POST | `/api/v1/rules/data-transforms/{id}/execute` | Execute data transform |
| POST | `/api/v1/rules/activities` | Create/update activity |
| POST | `/api/v1/rules/activities/{id}/execute` | Execute activity |
| GET | `/api/v1/rules/resolve/{name}` | Resolve rule by name + context |

## 10. Event Hooks

- `rule.evaluated` → Log evaluation result for tracing
- `rule.created` → Validate rule structure
- `rule.updated` → Invalidate cache, notify dependents
- `rule.version.conflict` → Alert on conflicting versions
- `declare.expression.changed` → Recompute dependent properties
- `declare.constraint.violated` → Return validation errors