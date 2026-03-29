package vn.com.fecredit.bpm.data.service;

/**
 * Sealed interface representing a single action within a Data Transform.
 * Supports 4 action types aligned with Pega Rule-Declare-Expressions:
 * <ul>
 *   <li>{@link SetAction} — set a property value on the target page</li>
 *   <li>{@link AppendAction} — append a value to a list property</li>
 *   <li>{@link RemoveAction} — remove a property from the target page</li>
 *   <li>{@link ApplyDataTransformAction} — call another Data Transform (nested)</li>
 * </ul>
 */
public sealed interface DataTransformAction
        permits DataTransformAction.SetAction,
                DataTransformAction.AppendAction,
                DataTransformAction.RemoveAction,
                DataTransformAction.ApplyDataTransformAction {

    /**
     * Set a property value on the target page.
     *
     * @param targetProperty   dot-notation path, e.g. ".Customer.Name"
     * @param sourceExpression the value or property reference or expression
     * @param sourceType       how to interpret sourceExpression
     */
    record SetAction(String targetProperty, String sourceExpression, SourceType sourceType)
            implements DataTransformAction {}

    /**
     * Append a value to a list (array) property on the target page.
     *
     * @param targetProperty   dot-notation path to the array, e.g. ".Items"
     * @param sourceExpression the value or property reference to append
     */
    record AppendAction(String targetProperty, String sourceExpression)
            implements DataTransformAction {}

    /**
     * Remove a property from the target page.
     *
     * @param targetProperty dot-notation path, e.g. ".TempData"
     */
    record RemoveAction(String targetProperty) implements DataTransformAction {}

    /**
     * Apply (call) another Data Transform by name.
     * Enables nested/recursive Data Transform composition.
     *
     * @param dataTransformName the name of the Data Transform rule to invoke
     */
    record ApplyDataTransformAction(String dataTransformName) implements DataTransformAction {}
}
