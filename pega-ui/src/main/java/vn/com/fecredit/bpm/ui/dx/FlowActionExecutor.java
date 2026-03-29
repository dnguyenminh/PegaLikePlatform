package vn.com.fecredit.bpm.ui.dx;

import java.util.Map;

/**
 * Abstraction for executing flow actions without direct dependency on pega-workflow.
 * Implemented by pega-app or pega-workflow and injected at runtime.
 */
public interface FlowActionExecutor {

    /**
     * Execute a flow action and return the next view name to render.
     *
     * @param caseId     the case identifier
     * @param actionName the flow action name (e.g., "Approve", "Reject", "Submit")
     * @param formData   submitted form data
     * @return the next view name to render, or null if flow completed
     */
    String executeAction(String caseId, String actionName, Map<String, Object> formData);
}
