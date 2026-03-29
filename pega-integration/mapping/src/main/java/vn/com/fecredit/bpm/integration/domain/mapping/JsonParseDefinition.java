package vn.com.fecredit.bpm.integration.domain.mapping;

import java.util.List;

/**
 * Rule-Parse-JSON definition — parses JSON document into Clipboard properties.
 * Stored as JSONB content in the rules table with rule_type = "Rule-Parse-JSON".
 *
 * @param rootClass     target class on Clipboard
 * @param mappings      JSON path → property mappings
 * @param strictMode    fail if JSON doesn't match expected structure
 * @param arrayHandling how to handle JSON arrays
 */
public record JsonParseDefinition(
    String rootClass,
    List<JsonParseFieldMapping> mappings,
    boolean strictMode,
    ArrayHandling arrayHandling
) {
    public enum ArrayHandling { FIRST_ELEMENT, ALL_ELEMENTS, PAGE_LIST }

    /**
     * Single field mapping from JSON path to clipboard property.
     *
     * @param jsonPath     JSON path source
     * @param mapTo        clipboard property target
     * @param dataType     expected data type
     * @param defaultValue fallback if path not found
     */
    public record JsonParseFieldMapping(
        String jsonPath,
        String mapTo,
        String dataType,
        String defaultValue
    ) {}
}
