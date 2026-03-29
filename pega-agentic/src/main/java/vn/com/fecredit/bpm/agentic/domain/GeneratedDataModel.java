package vn.com.fecredit.bpm.agentic.domain;

import java.util.List;

/**
 * AI-generated Data Model from a GenAI Blueprint.
 * Defines the properties/fields for the case data.
 *
 * @param className   the class name this data model applies to
 * @param description human-readable description
 * @param properties  list of generated properties
 */
public record GeneratedDataModel(
        String className,
        String description,
        List<Property> properties
) {
    public GeneratedDataModel {
        if (className == null || className.isBlank())
            throw new IllegalArgumentException("className must not be blank");
        if (properties == null) properties = List.of();
    }

    /**
     * A property/field in the data model.
     *
     * @param name         property name
     * @param dataType     data type: "TEXT", "INTEGER", "DECIMAL", "BOOLEAN", "DATE", "DATETIME", "PAGE", "PAGE_LIST"
     * @param required     whether the property is required
     * @param defaultValue optional default value
     */
    public record Property(String name, String dataType, boolean required, String defaultValue) {
        public Property {
            if (name == null || name.isBlank()) throw new IllegalArgumentException("property name must not be blank");
            if (dataType == null || dataType.isBlank()) dataType = "TEXT";
        }
    }
}
