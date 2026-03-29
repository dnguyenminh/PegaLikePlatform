package vn.com.fecredit.bpm.core.validation;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

/**
 * Executes ValidationRule items against form data (GAP-020).
 * Integrates into form submission flow.
 */
@Component
public class ValidationExecutor {

    public record ValidationError(String property, String messageKey, String detail) {}

    /**
     * Validate form data against a ValidationRule.
     * @return list of errors (empty if valid)
     */
    public List<ValidationError> validate(ValidationRule rule, JsonNode formData) {
        List<ValidationError> errors = new ArrayList<>();
        if (rule == null || rule.items() == null) return errors;

        for (var item : rule.items()) {
            JsonNode value = formData != null ? formData.get(item.property()) : null;
            boolean hasValue = value != null && !value.isNull() && !value.asText().isBlank();

            if (item.required() && !hasValue) {
                errors.add(new ValidationError(item.property(), item.errorMessageKey(),
                        "Required field is missing"));
                continue;
            }
            if (!hasValue) continue;

            if (item.format() == ValidationRule.ValidationFormat.REGEX
                    && item.pattern() != null) {
                if (!Pattern.matches(item.pattern(), value.asText())) {
                    errors.add(new ValidationError(item.property(), item.errorMessageKey(),
                            "Value does not match pattern: " + item.pattern()));
                }
            }
        }
        return errors;
    }
}
