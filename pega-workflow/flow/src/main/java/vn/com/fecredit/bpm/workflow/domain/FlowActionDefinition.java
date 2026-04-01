package vn.com.fecredit.bpm.workflow.domain;

import java.util.List;

/**
 * Flow Action definition — a SEPARATE entity from shapes and connectors.
 * Controls what happens when a user interacts with an Assignment.
 *
 * <p>Two types:
 * <ul>
 *   <li><b>CONNECTOR</b> — advances flow along the matching connector</li>
 *   <li><b>LOCAL</b> — updates data without advancing flow (e.g. Save Draft)</li>
 * </ul>
 *
 * <p>In Pega, this is Rule-Obj-FlowAction. The viewId (form to display)
 * belongs HERE, not on the Assignment shape.
 *
 * @param actionName   display name (e.g. "Submit", "Approve", "Reject")
 * @param actionType   CONNECTOR or LOCAL
 * @param viewId       section/view reference — form displayed for this action
 * @param preProcessing  steps run before form displays
 * @param postProcessing steps run after user submits
 * @param validateRule   validate rule reference
 * @param confirmMessage confirm dialog text before executing
 * @param style          button visual style
 */
public record FlowActionDefinition(
        String actionName,
        ActionType actionType,
        String viewId,
        List<ProcessingStep> preProcessing,
        List<ProcessingStep> postProcessing,
        String validateRule,
        String confirmMessage,
        ActionStyle style
) {
    public enum ActionType { CONNECTOR, LOCAL }

    public enum ActionStyle { PRIMARY, SECONDARY, DANGER, LINK }

    /**
     * A processing step (Data Transform or Activity) run before/after form.
     */
    public record ProcessingStep(String type, String ruleName) {
        // type: DATA_TRANSFORM, ACTIVITY, AUTOMATION
    }
}
