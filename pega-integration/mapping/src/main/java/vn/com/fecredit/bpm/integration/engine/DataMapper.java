package vn.com.fecredit.bpm.integration.engine;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.*;

/**
 * DataMapper — converts data between external connector format and Clipboard format.
 * Supports JSONPath-style dot-notation mapping rules.
 */
@Component
public class DataMapper {

    private static final Logger log = LoggerFactory.getLogger(DataMapper.class);

    private final ObjectMapper objectMapper;

    public DataMapper(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    /**
     * Map request data from Clipboard format to connector input format.
     * mappingRules: [{"source": "clipboard.path", "target": "connector.field", "transform": "NONE|UPPERCASE|LOWERCASE|DATE_FORMAT"}]
     */
    @SuppressWarnings("unchecked")
    public Map<String, Object> mapRequest(Map<String, Object> clipboardData,
                                          String mappingRulesJson) {
        if (mappingRulesJson == null || mappingRulesJson.isBlank()) {
            return clipboardData != null ? clipboardData : Map.of();
        }
        try {
            List<Map<String, Object>> rules = objectMapper.readValue(mappingRulesJson, List.class);
            Map<String, Object> result = new LinkedHashMap<>();
            for (var rule : rules) {
                String source = (String) rule.get("source");
                String target = (String) rule.get("target");
                String transform = (String) rule.getOrDefault("transform", "NONE");
                Object value = getNestedValue(clipboardData, source);
                if (value != null) {
                    value = applyTransform(value, transform);
                    setNestedValue(result, target, value);
                }
            }
            return result;
        } catch (Exception e) {
            log.warn("Request mapping failed: {}", e.getMessage());
            return clipboardData != null ? clipboardData : Map.of();
        }
    }

    /**
     * Map response data from connector output format to Clipboard format.
     */
    @SuppressWarnings("unchecked")
    public Map<String, Object> mapResponse(Map<String, Object> connectorResponse,
                                           String mappingRulesJson) {
        if (mappingRulesJson == null || mappingRulesJson.isBlank()) {
            return connectorResponse != null ? connectorResponse : Map.of();
        }
        try {
            List<Map<String, Object>> rules = objectMapper.readValue(mappingRulesJson, List.class);
            Map<String, Object> result = new LinkedHashMap<>();
            for (var rule : rules) {
                String source = (String) rule.get("source");
                String target = (String) rule.get("target");
                String transform = (String) rule.getOrDefault("transform", "NONE");
                Object value = getNestedValue(connectorResponse, source);
                if (value != null) {
                    value = applyTransform(value, transform);
                    setNestedValue(result, target, value);
                }
            }
            return result;
        } catch (Exception e) {
            log.warn("Response mapping failed: {}", e.getMessage());
            return connectorResponse != null ? connectorResponse : Map.of();
        }
    }

    @SuppressWarnings("unchecked")
    private Object getNestedValue(Map<String, Object> data, String path) {
        if (data == null || path == null) return null;
        String[] parts = path.split("\\.");
        Object current = data;
        for (String part : parts) {
            if (current instanceof Map<?, ?> map) {
                current = ((Map<String, Object>) map).get(part);
            } else {
                return null;
            }
        }
        return current;
    }

    @SuppressWarnings("unchecked")
    private void setNestedValue(Map<String, Object> data, String path, Object value) {
        String[] parts = path.split("\\.");
        Map<String, Object> current = data;
        for (int i = 0; i < parts.length - 1; i++) {
            current = (Map<String, Object>) current.computeIfAbsent(parts[i], k -> new LinkedHashMap<>());
        }
        current.put(parts[parts.length - 1], value);
    }

    private Object applyTransform(Object value, String transform) {
        if (transform == null || "NONE".equals(transform)) return value;
        return switch (transform) {
            case "UPPERCASE" -> value instanceof String s ? s.toUpperCase() : value;
            case "LOWERCASE" -> value instanceof String s ? s.toLowerCase() : value;
            case "TO_STRING" -> String.valueOf(value);
            case "TO_INTEGER" -> value instanceof String s ? Integer.parseInt(s) : value;
            default -> value;
        };
    }
}
