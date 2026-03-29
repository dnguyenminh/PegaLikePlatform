package vn.com.fecredit.bpm.data.service;

import com.fasterxml.jackson.databind.JsonNode;

import java.util.List;

/**
 * Service for evaluating and executing Declarative Rules:
 * Declare Trigger (A13.1), Declare OnChange (A13.2), Declare Index (A13.3).
 */
public interface DeclarativeRuleService {

    /**
     * Evaluate OnChange rules: compare old vs new data to detect changed properties,
     * then return the list of target activities that should be triggered.
     *
     * @param className the class context (e.g. "Work-Loan")
     * @param oldData   the previous state of the data (JsonNode)
     * @param newData   the current state of the data (JsonNode)
     * @return list of target activity names that were triggered by property changes
     */
    List<String> evaluateOnChange(String className, JsonNode oldData, JsonNode newData);

    /**
     * Execute Declare Trigger rules for a given class and timing.
     * Resolves all trigger rules matching the class and timing, evaluates conditions,
     * and executes the associated activities.
     *
     * @param className  the class context (e.g. "Work-Loan")
     * @param timing     BEFORE_SAVE or AFTER_SAVE
     * @param entityData the current entity data for condition evaluation
     */
    void executeTriggers(String className, TriggerTiming timing, JsonNode entityData);

    /**
     * Rebuild denormalized index for a given class and source property.
     * Stub implementation for index maintenance (A13.3).
     *
     * @param className      the class context
     * @param sourceProperty the source property path to re-index
     */
    void rebuildIndex(String className, String sourceProperty);
}
