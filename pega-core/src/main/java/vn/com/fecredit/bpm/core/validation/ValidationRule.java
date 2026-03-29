package vn.com.fecredit.bpm.core.validation;

import java.util.List;

/**
 * Validation Rule record (GAP-020).
 * Defines validation items to be executed during form submission.
 *
 * @param name       rule name
 * @param appliesTo  class this validation applies to
 * @param items      list of validation items
 */
public record ValidationRule(
        String name,
        String appliesTo,
        List<ValidationItem> items
) {
    /**
     * Single validation item for a property.
     *
     * @param property        property path to validate
     * @param required        whether the property is required
     * @param format          validation format type
     * @param pattern         regex or expression pattern
     * @param errorMessageKey i18n key for error message
     */
    public record ValidationItem(
            String property,
            boolean required,
            ValidationFormat format,
            String pattern,
            String errorMessageKey
    ) {}

    public enum ValidationFormat {
        REGEX, WHEN_RULE, RANGE, NONE
    }
}
