# Platform Architecture - Rule Resolution

This document codifies the architectural standards for Rule Resolution within the BPM platform, ensuring parity with Pega Infinity 25.

## 1. Core Principles

### Decoupled Engine
Rule Resolution logic is centralized in the `pega-core` module within the `RuleResolutionService`. Sub-modules providing specific Rule types (e.g., `pega-data` for properties) must NOT implement their own resolution logic.

### Generic Rule Contract
Every rule type in the system must implement the `BaseRule` interface:

```java
public interface BaseRule {
    String getName();
    String getClassName();
    String getRuleset();
    String getVersion();
    String getRuleKey(); // Used for shadowing
}
```

## 2. Resolution Algorithm (The Search Order)

The engine follows a recursive search algorithm:

1.  **Current Class**: Check for the rule in the starting class.
2.  **Versioning**: If multiple versions exist in the same class, the highest version wins.
3.  **Pattern Inheritance**: Traverse upwards by stripping name segments (e.g., `A-B-C` -> `A-B` -> `A`).
4.  **Directed Inheritance**: Follow the explicit `directedInheritance` or `parentClass` if defined in the `ClassRule`.

**Shadowing Policy**: The search stops at the first (closest) class that contains the rule key.

## 3. Class Hierarchy
`ClassRule` is the fundamental metadata. It resides in `pega-core` because all Rule types depend on it for inheritance traversal.

## 4. Implementation Guide for New Rules
To add a new rule type (e.g., `Activity`):
1.  Define the entity in your module and implement `BaseRule`.
2.  Inject `RuleResolutionService` into your service layer.
3.  Call `ruleResolutionService.resolveRules(className, repository::findByClassName)`.
