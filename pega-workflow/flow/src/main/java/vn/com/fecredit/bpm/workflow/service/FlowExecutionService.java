package vn.com.fecredit.bpm.workflow.service;

import com.fasterxml.jackson.databind.JsonNode;
import vn.com.fecredit.bpm.workflow.domain.FlowInstance;

import java.util.UUID;

/**
 * Service for executing BPMN Flows attached to Cases.
 *
 * <p>Responsibilities:
 * <ul>
 *   <li>Start a flow for a case by resolving the flow rule definition</li>
 *   <li>Complete an assignment and advance the flow to the next shape</li>
 *   <li>Evaluate a decision shape by calling a When Rule to choose a branch</li>
 *   <li>Query the current status of a running flow</li>
 * </ul>
 *
 * <p>Publishes domain events: {@code flow.started}, {@code flow.completed}, {@code flow.shape.entered}
 *
 * @see FlowInstance
 */
public interface FlowExecutionService {

    /**
     * Start executing a Flow for a Case.
     * Resolves the flow rule definition, creates a FlowInstance,
     * and advances past the StartShape to the first real shape.
     *
     * @param caseId       the case identifier (e.g. "C-10001")
     * @param flowRuleName the name of the Rule-Obj-Flow to execute
     * @return the created and started FlowInstance
     * @throws IllegalArgumentException if the flow rule cannot be resolved
     */
    FlowInstance startFlow(String caseId, String flowRuleName);

    /**
     * Complete an assignment and advance the flow to the next shape.
     *
     * @param assignmentId the UUID of the assignment being completed
     * @param action       the action/outcome chosen (e.g. "Approve", "Reject")
     * @param formData     optional form data submitted with the action
     * @return the updated FlowInstance
     * @throws IllegalArgumentException if the assignment is not found
     * @throws IllegalStateException    if the flow is not in RUNNING status
     */
    FlowInstance completeAssignment(UUID assignmentId, String action, JsonNode formData);

    /**
     * Evaluate a Decision shape by calling the associated When Rule.
     * Returns the connector label/id of the chosen branch.
     *
     * @param caseId       the case identifier
     * @param whenRuleName the When Rule name to evaluate
     * @return the label or connector id of the selected branch
     */
    String evaluateDecision(String caseId, String whenRuleName);

    /**
     * Get the current status of a flow for a case.
     *
     * @param caseId   the case identifier
     * @param flowName the flow name
     * @return the FlowInstance with current state
     * @throws IllegalArgumentException if no flow instance found
     */
    FlowInstance getFlowStatus(String caseId, String flowName);
}
