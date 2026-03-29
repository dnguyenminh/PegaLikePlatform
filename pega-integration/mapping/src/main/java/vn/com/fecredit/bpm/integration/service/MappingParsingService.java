package vn.com.fecredit.bpm.integration.service;

import java.util.List;
import java.util.Map;

/**
 * Service for data format mapping and parsing operations.
 *
 * <p>Handles 4 rule types:
 * <ul>
 *   <li>Rule-Map-JSON: serialize Clipboard data → JSON (A26.1)</li>
 *   <li>Rule-Parse-JSON: deserialize JSON → Clipboard data (A26.2)</li>
 *   <li>Rule-Parse-XML: parse XML via XPath mappings (A15.2)</li>
 *   <li>Rule-Parse-Delimited: parse CSV/TSV with field mappings (A19.1)</li>
 * </ul>
 *
 * <p>Requirements: A15.2, A19.1, A26.1-A26.3
 */
public interface MappingParsingService {

    /**
     * Map Clipboard data to JSON string using Rule-Map-JSON definition.
     *
     * @param clipboardData source data from Clipboard
     * @param ruleName      name of the Rule-Map-JSON rule
     * @param className     class the rule applies to
     * @return JSON string representation
     */
    String mapToJson(Map<String, Object> clipboardData, String ruleName, String className);

    /**
     * Parse JSON string to Clipboard data using Rule-Parse-JSON definition.
     *
     * @param json      JSON string to parse
     * @param ruleName  name of the Rule-Parse-JSON rule
     * @param className class the rule applies to
     * @return parsed Clipboard data as property map
     */
    Map<String, Object> parseJson(String json, String ruleName, String className);

    /**
     * Parse XML string to Clipboard data using Rule-Parse-XML definition with XPath mappings.
     *
     * @param xml       XML string to parse
     * @param ruleName  name of the Rule-Parse-XML rule
     * @param className class the rule applies to
     * @return parsed Clipboard data as property map
     */
    Map<String, Object> parseXml(String xml, String ruleName, String className);

    /**
     * Parse delimited text (CSV/TSV) to list of Clipboard records
     * using Rule-Parse-Delimited definition.
     *
     * @param content   delimited text content
     * @param ruleName  name of the Rule-Parse-Delimited rule
     * @param className class the rule applies to
     * @return list of parsed records, each as a property map
     */
    List<Map<String, Object>> parseDelimited(String content, String ruleName, String className);
}
