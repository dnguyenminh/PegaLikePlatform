package vn.com.fecredit.bpm.core.core.rule;

/**
 * Base interface for all Pega-style rules in the BPM platform.
 * Implements the Situational Layer Cake pattern for rule resolution.
 */
public interface BaseRule {
    String getName();
    String getClassName();
    String getRuleset();
    String getVersion();

    /**
     * Composite key used for Shadowing: {className}:{name}
     * Child class rules with the same key override parent class rules.
     */
    default String getRuleKey() {
        return getClassName() + ":" + getName();
    }
}
