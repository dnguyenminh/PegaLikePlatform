package vn.com.fecredit.bpm.core.domain;

/**
 * Ruleset Stack entry — identifies a specific ruleset version and its type.
 * Used in ResolutionContext to define the ruleset priority order.
 */
public record RulesetStack(
    String rulesetName,
    String rulesetVersion,
    RulesetType type
) {}
