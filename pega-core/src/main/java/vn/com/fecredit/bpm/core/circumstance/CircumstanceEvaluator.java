package vn.com.fecredit.bpm.core.circumstance;

import com.fasterxml.jackson.databind.JsonNode;
import vn.com.fecredit.bpm.core.domain.ResolutionContext;

import java.time.LocalDate;
import java.util.Map;
import java.util.Objects;

/**
 * Sealed interface for Circumstance-based rule specialization (§8).
 * Priority: Template (3) > Property (2) > Date (1).
 *
 * Rules can be specialized by circumstance — when multiple rules match,
 * the one with the highest-priority circumstance wins.
 */
public sealed interface CircumstanceEvaluator
        permits CircumstanceEvaluator.PropertyCircumstance,
                CircumstanceEvaluator.DateCircumstance,
                CircumstanceEvaluator.TemplateCircumstance {

    /** Evaluate whether this circumstance matches the given context. */
    boolean matches(ResolutionContext context, JsonNode ruleContent);

    /** Priority for sorting: higher = more specific. */
    int priority();

    /**
     * Property-based circumstance — matches when a property equals a value.
     * Priority: 2
     */
    record PropertyCircumstance(
            String propertyName,
            String operator,
            Object value
    ) implements CircumstanceEvaluator {

        @Override
        public boolean matches(ResolutionContext context, JsonNode ruleContent) {
            if (ruleContent == null || !ruleContent.has(propertyName)) return false;
            String actual = ruleContent.get(propertyName).asText();
            return switch (operator) {
                case "=", "==" -> Objects.equals(actual, String.valueOf(value));
                case "!=" -> !Objects.equals(actual, String.valueOf(value));
                default -> false;
            };
        }

        @Override
        public int priority() { return 2; }
    }


    /**
     * Date-range circumstance — matches when current date falls within range.
     * Priority: 1
     */
    record DateCircumstance(
            LocalDate startDate,
            LocalDate endDate
    ) implements CircumstanceEvaluator {

        @Override
        public boolean matches(ResolutionContext context, JsonNode ruleContent) {
            LocalDate now = LocalDate.now();
            return !now.isBefore(startDate) && !now.isAfter(endDate);
        }

        @Override
        public int priority() { return 1; }
    }

    /**
     * Template-based circumstance — matches when template values align.
     * Priority: 3 (highest specificity)
     */
    record TemplateCircumstance(
            String templateId,
            Map<String, Object> templateValues
    ) implements CircumstanceEvaluator {

        @Override
        public boolean matches(ResolutionContext context, JsonNode ruleContent) {
            if (ruleContent == null || templateValues == null) return false;
            return templateValues.entrySet().stream()
                    .allMatch(e -> ruleContent.has(e.getKey())
                            && ruleContent.get(e.getKey()).asText()
                                .equals(String.valueOf(e.getValue())));
        }

        @Override
        public int priority() { return 3; }
    }
}
