package vn.com.fecredit.bpm.security.domain;

import java.util.Map;

/**
 * Sealed interface for ABAC conditions in the 7-step security pipeline.
 * Evaluates subject, resource, and environment attributes.
 */
public sealed interface ABACCondition permits
        ABACCondition.SubjectAttributeCondition,
        ABACCondition.ResourceAttributeCondition,
        ABACCondition.EnvironmentAttributeCondition {

    boolean evaluate(ABACContext context);

    record SubjectAttributeCondition(String attribute, String operator, String value)
            implements ABACCondition {
        @Override
        public boolean evaluate(ABACContext context) {
            return ComparisonUtils.compare(context.subjectAttributes().get(attribute), operator, value);
        }
    }

    record ResourceAttributeCondition(String attribute, String operator, String value)
            implements ABACCondition {
        @Override
        public boolean evaluate(ABACContext context) {
            return ComparisonUtils.compare(context.resourceAttributes().get(attribute), operator, value);
        }
    }

    record EnvironmentAttributeCondition(String attribute, String operator, String value)
            implements ABACCondition {
        @Override
        public boolean evaluate(ABACContext context) {
            return ComparisonUtils.compare(context.environmentAttributes().get(attribute), operator, value);
        }
    }

    record ABACContext(
            Map<String, String> subjectAttributes,
            Map<String, String> resourceAttributes,
            Map<String, String> environmentAttributes
    ) {}
}
