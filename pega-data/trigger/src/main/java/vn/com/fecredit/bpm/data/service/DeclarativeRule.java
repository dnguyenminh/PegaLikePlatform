package vn.com.fecredit.bpm.data.service;

import java.util.List;

/**
 * Sealed interface representing the three types of Declarative Rules in the BPM platform.
 * <ul>
 *   <li>{@link TriggerRule} — fires when data changes on DB (before/after save hooks) (A13.1)</li>
 *   <li>{@link OnChangeRule} — fires when Property changes on Clipboard (in-memory change detection) (A13.2)</li>
 *   <li>{@link IndexRule} — auto-index to child table (maintain denormalized indexes) (A13.3)</li>
 * </ul>
 */
public sealed interface DeclarativeRule
        permits DeclarativeRule.TriggerRule,
                DeclarativeRule.OnChangeRule,
                DeclarativeRule.IndexRule {

    /** Rule name */
    String name();

    /** Class this rule applies to (e.g. "Work-Loan") */
    String appliesTo();

    /**
     * Declare Trigger — fires when data changes on DB (A13.1).
     * Executes an associated activity/data-transform at BEFORE_SAVE or AFTER_SAVE timing.
     *
     * @param name           rule name
     * @param appliesTo      class this trigger applies to
     * @param triggerTiming  when to fire: BEFORE_SAVE or AFTER_SAVE
     * @param actionType     ACTIVITY or DATA_TRANSFORM
     * @param targetActivity the activity or data-transform rule to execute
     * @param conditions     map of condition expressions that must all be true for trigger to fire
     */
    record TriggerRule(
            String name,
            String appliesTo,
            TriggerTiming triggerTiming,
            String actionType,
            String targetActivity,
            List<String> conditions
    ) implements DeclarativeRule {}

    /**
     * Declare OnChange — fires when any watched property changes on Clipboard (A13.2).
     * Detects in-memory property changes and executes the target activity.
     *
     * @param name              rule name
     * @param appliesTo         class this rule applies to
     * @param watchedProperties list of property paths to monitor for changes
     * @param targetActivity    the activity rule to execute when a change is detected
     */
    record OnChangeRule(
            String name,
            String appliesTo,
            List<String> watchedProperties,
            String targetActivity
    ) implements DeclarativeRule {}

    /**
     * Declare Index — auto-index property to child/denormalized table (A13.3).
     * Maintains denormalized indexes for search optimization.
     *
     * @param name           rule name
     * @param appliesTo      class this rule applies to
     * @param sourceProperty the JSONB property path to index
     * @param targetClass    the target class/table for the denormalized index
     * @param targetProperty the target column/property name in the index table
     */
    record IndexRule(
            String name,
            String appliesTo,
            String sourceProperty,
            String targetClass,
            String targetProperty
    ) implements DeclarativeRule {}
}
