package vn.com.fecredit.bpm.devops.domain;

/**
 * Sealed interface for Ruleset lifecycle actions.
 * Supports lock, unlock, skim, and branch operations.
 */
public sealed interface RulesetLifecycleAction permits
        RulesetLifecycleAction.LockRuleset,
        RulesetLifecycleAction.UnlockRuleset,
        RulesetLifecycleAction.SkimRuleset,
        RulesetLifecycleAction.BranchRuleset {

    String rulesetName();
    String rulesetVersion();

    /** Lock a ruleset version — no more edits allowed. */
    record LockRuleset(String rulesetName, String rulesetVersion) implements RulesetLifecycleAction {}

    /** Unlock a previously locked ruleset — re-enable edits. */
    record UnlockRuleset(String rulesetName, String rulesetVersion) implements RulesetLifecycleAction {}

    /** Skim a ruleset — remove old rule versions, keep only highest. */
    record SkimRuleset(String rulesetName, String rulesetVersion, boolean keepHistory)
            implements RulesetLifecycleAction {}

    /** Branch a ruleset — create a shadow copy for parallel development. */
    record BranchRuleset(String rulesetName, String rulesetVersion, String branchName)
            implements RulesetLifecycleAction {}
}
