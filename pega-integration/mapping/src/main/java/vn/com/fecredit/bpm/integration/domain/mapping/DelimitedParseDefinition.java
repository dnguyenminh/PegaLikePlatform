package vn.com.fecredit.bpm.integration.domain.mapping;

import java.util.List;

/**
 * Rule-Parse-Delimited definition — parses CSV/TSV/delimited files into Clipboard properties.
 * Stored as JSONB content in the rules table with rule_type = "Rule-Parse-Delimited".
 *
 * @param delimiter       field separator character (e.g. ",", "\t", "|", ";")
 * @param escapeCharacter escape/quote character (typically '"')
 * @param encoding        file encoding (default UTF-8)
 * @param hasHeader       whether file has a header row
 * @param fields          column → property mappings
 * @param skipLines       number of lines to skip at start
 * @param maxRecords      maximum records to parse (0 = unlimited)
 * @param stopOnError     stop parsing on first error
 */
public record DelimitedParseDefinition(
    String delimiter,
    String escapeCharacter,
    String encoding,
    boolean hasHeader,
    List<DelimitedFieldMapping> fields,
    int skipLines,
    int maxRecords,
    boolean stopOnError
) {
    /**
     * Single column → property mapping.
     *
     * @param index          column index (1-based)
     * @param headerName     header name (if hasHeader=true)
     * @param mapTo          clipboard property target
     * @param dataType       expected data type
     * @param dateFormat     date format pattern (for DATE type)
     * @param trimWhitespace trim whitespace from values
     */
    public record DelimitedFieldMapping(
        int index,
        String headerName,
        String mapTo,
        String dataType,
        String dateFormat,
        boolean trimWhitespace
    ) {}
}
