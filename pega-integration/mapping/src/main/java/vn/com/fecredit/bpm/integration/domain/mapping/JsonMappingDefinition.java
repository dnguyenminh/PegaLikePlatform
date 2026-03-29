package vn.com.fecredit.bpm.integration.domain.mapping;

import java.util.List;

/**
 * Rule-Map-JSON definition — maps Clipboard data to/from JSON structure.
 * Stored as JSONB content in the rules table with rule_type = "Rule-Map-JSON".
 *
 * @param rootClass        source/target class on Clipboard
 * @param mappingDirection CLIPBOARD_TO_JSON or JSON_TO_CLIPBOARD
 * @param mappings         property ↔ JSON path mappings
 * @param nullHandling     how to handle null values: OMIT, INCLUDE_NULL, EMPTY_STRING
 * @param dateFormat       default date format (ISO 8601)
 * @param prettyPrint      whether to format JSON output
 */
public record JsonMappingDefinition(
    String rootClass,
    MappingDirection mappingDirection,
    List<JsonFieldMapping> mappings,
    NullHandling nullHandling,
    String dateFormat,
    boolean prettyPrint
) {
    public enum MappingDirection { CLIPBOARD_TO_JSON, JSON_TO_CLIPBOARD }
    public enum NullHandling { OMIT, INCLUDE_NULL, EMPTY_STRING }

    /**
     * Single field mapping between JSON path and clipboard property.
     *
     * @param jsonPath          JSON path (e.g. "$.customer.name" or "customer.name")
     * @param clipboardProperty clipboard property reference
     * @param dataType          expected data type
     */
    public record JsonFieldMapping(
        String jsonPath,
        String clipboardProperty,
        String dataType
    ) {}
}
