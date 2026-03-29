package vn.com.fecredit.bpm.agentic.domain;

import java.util.List;

/**
 * AI-generated UI Section from a GenAI Blueprint.
 * Defines a form layout with fields for a specific step or view.
 *
 * @param name        section name
 * @param description human-readable description
 * @param layout      layout type: "ONE_COLUMN", "TWO_COLUMN", "THREE_COLUMN", "TAB"
 * @param fields      list of field references in this section
 */
public record GeneratedUISection(
        String name,
        String description,
        String layout,
        List<FieldReference> fields
) {
    public GeneratedUISection {
        if (name == null || name.isBlank()) throw new IllegalArgumentException("name must not be blank");
        if (layout == null || layout.isBlank()) layout = "ONE_COLUMN";
        if (fields == null) fields = List.of();
    }

    /**
     * A field reference within a UI section.
     *
     * @param propertyName the property this field binds to
     * @param label        display label
     * @param controlType  UI control: "TEXT_INPUT", "TEXT_AREA", "DROPDOWN", "DATE_PICKER", "CHECKBOX", "FILE_UPLOAD"
     * @param required     whether the field is required
     * @param readOnly     whether the field is read-only
     */
    public record FieldReference(
            String propertyName,
            String label,
            String controlType,
            boolean required,
            boolean readOnly
    ) {
        public FieldReference {
            if (propertyName == null || propertyName.isBlank())
                throw new IllegalArgumentException("propertyName must not be blank");
            if (controlType == null || controlType.isBlank()) controlType = "TEXT_INPUT";
            if (label == null || label.isBlank()) label = propertyName;
        }
    }
}
