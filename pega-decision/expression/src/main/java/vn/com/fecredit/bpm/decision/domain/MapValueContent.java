package vn.com.fecredit.bpm.decision.domain;

import java.util.List;

/**
 * JSONB content schema for Rule-Declare-MapValue (G12).
 * Stored inside Rule.content as JSONB.
 * Supports 1D (rowKey only) and 2D (rowKey + colKey) matrix lookups.
 */
public record MapValueContent(
        String keyProperty,
        String valueProperty,
        String keyDataType,
        String valueDataType,
        List<MapEntry> entries,
        String defaultValue,
        boolean caseSensitive
) {
    public record MapEntry(String key, String value, String label) {}
}
