package vn.com.fecredit.bpm.workflow.service;

import vn.com.fecredit.bpm.workflow.domain.FlowDefinition;

/**
 * Resolves a {@link FlowDefinition} by flow rule name.
 *
 * <p>Abstracts the rule resolution mechanism so that
 * {@link FlowExecutionServiceImpl} doesn't depend directly on
 * the core module's RuleResolutionService or repository layer.
 */
public interface FlowDefinitionResolver {

    /**
     * Resolve a flow definition by its rule name.
     *
     * @param flowRuleName the name of the Rule-Obj-Flow
     * @return the parsed FlowDefinition
     * @throws IllegalArgumentException if the flow rule cannot be found or parsed
     */
    FlowDefinition resolve(String flowRuleName);
}
