package vn.com.fecredit.bpm.ui.domain.ui;

import java.util.Map;

/**
 * Sealed interface for field or section references within a layout.
 */
public sealed interface FieldOrSection
        permits FieldOrSection.FieldReference,
                FieldOrSection.EmbeddedSection,
                FieldOrSection.DynamicField {

    /** Reference to a field component */
    record FieldReference(
            String propertyPath,
            String componentType,
            String label,
            boolean required,
            boolean readOnly,
            String visibilityCondition,
            Map<String, Object> config
    ) implements FieldOrSection {}

    /** Embedded section reference */
    record EmbeddedSection(
            String sectionName,
            String className,
            String visibilityCondition
    ) implements FieldOrSection {}

    /** Dynamic field resolved at runtime */
    record DynamicField(
            String propertyPath,
            String resolverRule,
            Map<String, Object> parameters
    ) implements FieldOrSection {}
}
