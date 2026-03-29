package vn.com.fecredit.bpm.integration.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.integration.domain.mapping.*;
import vn.com.fecredit.bpm.integration.domain.mapping.JsonMappingDefinition.*;
import vn.com.fecredit.bpm.integration.domain.mapping.JsonParseDefinition.*;
import vn.com.fecredit.bpm.integration.domain.mapping.XmlParseDefinition.*;
import vn.com.fecredit.bpm.integration.domain.mapping.DelimitedParseDefinition.*;

import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.xpath.*;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;
import org.xml.sax.InputSource;

import java.io.*;
import java.util.*;

/**
 * Implementation of MappingParsingService.
 * Resolves Rule definitions from the rules table and performs data transformations.
 *
 * <p>Requirements: A15.2, A19.1, A26.1-A26.3
 */
@Service
public class MappingParsingServiceImpl implements MappingParsingService {

    private static final Logger log = LoggerFactory.getLogger(MappingParsingServiceImpl.class);

    static final String RULE_MAP_JSON = "Rule-Map-JSON";
    static final String RULE_PARSE_JSON = "Rule-Parse-JSON";
    static final String RULE_PARSE_XML = "Rule-Parse-XML";
    static final String RULE_PARSE_DELIMITED = "Rule-Parse-Delimited";

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;

    public MappingParsingServiceImpl(RuleRepository ruleRepository, ObjectMapper objectMapper) {
        this.ruleRepository = ruleRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    public String mapToJson(Map<String, Object> clipboardData, String ruleName, String className) {
        var rule = resolveRule(RULE_MAP_JSON, ruleName, className);
        var definition = parseDefinition(rule.getContent(), JsonMappingDefinition.class);

        var result = buildJsonFromMappings(clipboardData, definition);
        try {
            return definition.prettyPrint()
                ? objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(result)
                : objectMapper.writeValueAsString(result);
        } catch (JsonProcessingException e) {
            throw new MappingException("Failed to serialize JSON output", e);
        }
    }

    @Override
    public Map<String, Object> parseJson(String json, String ruleName, String className) {
        var rule = resolveRule(RULE_PARSE_JSON, ruleName, className);
        var definition = parseDefinition(rule.getContent(), JsonParseDefinition.class);

        JsonNode jsonNode;
        try {
            jsonNode = objectMapper.readTree(json);
        } catch (JsonProcessingException e) {
            throw new MappingException("Invalid JSON input", e);
        }

        return extractFromJson(jsonNode, definition);
    }

    @Override
    public Map<String, Object> parseXml(String xml, String ruleName, String className) {
        var rule = resolveRule(RULE_PARSE_XML, ruleName, className);
        var definition = parseDefinition(rule.getContent(), XmlParseDefinition.class);

        return extractFromXml(xml, definition);
    }

    @Override
    public List<Map<String, Object>> parseDelimited(String content, String ruleName, String className) {
        var rule = resolveRule(RULE_PARSE_DELIMITED, ruleName, className);
        var definition = parseDefinition(rule.getContent(), DelimitedParseDefinition.class);

        return extractFromDelimited(content, definition);
    }

    // --- JSON Mapping (Clipboard → JSON) ---

    ObjectNode buildJsonFromMappings(Map<String, Object> clipboardData,
                                     JsonMappingDefinition definition) {
        var root = objectMapper.createObjectNode();
        if (definition.mappings() == null) return root;

        for (var mapping : definition.mappings()) {
            Object value = getNestedValue(clipboardData, mapping.clipboardProperty());
            var nullHandling = definition.nullHandling() != null
                ? definition.nullHandling() : NullHandling.OMIT;

            if (value == null) {
                switch (nullHandling) {
                    case INCLUDE_NULL -> setJsonPath(root, mapping.jsonPath(), null);
                    case EMPTY_STRING -> setJsonPath(root, mapping.jsonPath(), "");
                    case OMIT -> { /* skip */ }
                }
            } else {
                setJsonPath(root, mapping.jsonPath(), value);
            }
        }
        return root;
    }

    // --- JSON Parsing (JSON → Clipboard) ---

    Map<String, Object> extractFromJson(JsonNode jsonNode, JsonParseDefinition definition) {
        var result = new LinkedHashMap<String, Object>();
        if (definition.mappings() == null) return result;

        for (var mapping : definition.mappings()) {
            Object value = getJsonPathValue(jsonNode, mapping.jsonPath());

            if (value == null && mapping.defaultValue() != null) {
                value = mapping.defaultValue();
            }

            if (definition.strictMode() && value == null) {
                throw new MappingException(
                    "Strict mode: JSON path not found: " + mapping.jsonPath());
            }

            if (value != null) {
                setNestedValue(result, mapping.mapTo(), convertType(value, mapping.dataType()));
            }
        }
        return result;
    }

    // --- XML Parsing (XPath → Clipboard) ---

    Map<String, Object> extractFromXml(String xml, XmlParseDefinition definition) {
        var result = new LinkedHashMap<String, Object>();
        try {
            var factory = DocumentBuilderFactory.newInstance();
            // Security: disable external entities
            factory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
            factory.setNamespaceAware(!definition.stripNamespaces());

            var builder = factory.newDocumentBuilder();
            Document doc = builder.parse(new InputSource(new StringReader(xml)));

            var xpathFactory = XPathFactory.newInstance();
            var xpath = xpathFactory.newXPath();

            // Set namespace context if bindings provided
            if (definition.namespaceBindings() != null && !definition.namespaceBindings().isEmpty()) {
                xpath.setNamespaceContext(new SimpleNamespaceContext(definition.namespaceBindings()));
            }

            if (definition.mappings() == null) return result;

            for (var mapping : definition.mappings()) {
                String value = evaluateXPath(xpath, doc, mapping.xpath(), mapping.defaultValue());
                if (value != null) {
                    setNestedValue(result, mapping.mapTo(),
                        convertType(value, mapping.dataType()));
                }
            }
        } catch (MappingException e) {
            throw e;
        } catch (Exception e) {
            throw new MappingException("Failed to parse XML", e);
        }
        return result;
    }

    // --- Delimited Parsing (CSV → Clipboard) ---

    List<Map<String, Object>> extractFromDelimited(String content,
                                                    DelimitedParseDefinition definition) {
        var records = new ArrayList<Map<String, Object>>();
        if (content == null || content.isBlank()) return records;

        String delimiter = definition.delimiter() != null ? definition.delimiter() : ",";
        String escape = definition.escapeCharacter() != null ? definition.escapeCharacter() : "\"";

        var lines = splitLines(content);
        int startLine = definition.skipLines();
        if (definition.hasHeader()) {
            startLine = Math.max(startLine, 1); // skip header row
        }

        int maxRecords = definition.maxRecords() > 0 ? definition.maxRecords() : Integer.MAX_VALUE;

        for (int i = startLine; i < lines.size() && records.size() < maxRecords; i++) {
            String line = lines.get(i);
            if (line.isBlank()) continue;

            try {
                var fields = splitDelimited(line, delimiter, escape);
                var record = mapDelimitedFields(fields, definition.fields());
                records.add(record);
            } catch (Exception e) {
                if (definition.stopOnError()) {
                    throw new MappingException(
                        "Error parsing line " + (i + 1) + ": " + e.getMessage(), e);
                }
                log.warn("Skipping line {}: {}", i + 1, e.getMessage());
            }
        }
        return records;
    }

    // --- Helper methods ---

    Rule resolveRule(String ruleType, String ruleName, String className) {
        var rules = ruleRepository.findForResolutionNoTenant(
            ruleType, ruleName, className,
            List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN));

        if (rules.isEmpty()) {
            throw new MappingException(
                "Rule not found: " + ruleType + "/" + ruleName + " for class " + className);
        }
        return rules.getFirst(); // highest version first (ordered by version DESC)
    }

    <T> T parseDefinition(JsonNode content, Class<T> type) {
        try {
            return objectMapper.treeToValue(content, type);
        } catch (JsonProcessingException e) {
            throw new MappingException("Failed to parse rule definition: " + type.getSimpleName(), e);
        }
    }

    @SuppressWarnings("unchecked")
    private Object getNestedValue(Map<String, Object> data, String path) {
        if (data == null || path == null) return null;
        String cleanPath = path.startsWith("$.") ? path.substring(2) : path;
        String[] parts = cleanPath.split("\\.");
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
        if (path == null) return;
        String cleanPath = path.startsWith("$.") ? path.substring(2) : path;
        String[] parts = cleanPath.split("\\.");
        Map<String, Object> current = data;
        for (int i = 0; i < parts.length - 1; i++) {
            current = (Map<String, Object>) current.computeIfAbsent(
                parts[i], k -> new LinkedHashMap<>());
        }
        current.put(parts[parts.length - 1], value);
    }

    private void setJsonPath(ObjectNode root, String jsonPath, Object value) {
        String cleanPath = jsonPath.startsWith("$.") ? jsonPath.substring(2) : jsonPath;
        String[] parts = cleanPath.split("\\.");
        ObjectNode current = root;
        for (int i = 0; i < parts.length - 1; i++) {
            var child = current.get(parts[i]);
            if (child == null || !child.isObject()) {
                child = objectMapper.createObjectNode();
                current.set(parts[i], child);
            }
            current = (ObjectNode) child;
        }
        String lastKey = parts[parts.length - 1];
        if (value == null) {
            current.putNull(lastKey);
        } else if (value instanceof String s) {
            current.put(lastKey, s);
        } else if (value instanceof Number n) {
            if (n instanceof Integer i) current.put(lastKey, i);
            else if (n instanceof Long l) current.put(lastKey, l);
            else if (n instanceof Double d) current.put(lastKey, d);
            else current.put(lastKey, n.doubleValue());
        } else if (value instanceof Boolean b) {
            current.put(lastKey, b);
        } else {
            current.put(lastKey, String.valueOf(value));
        }
    }

    private Object getJsonPathValue(JsonNode root, String jsonPath) {
        if (root == null || jsonPath == null) return null;
        String cleanPath = jsonPath.startsWith("$.") ? jsonPath.substring(2) : jsonPath;
        String[] parts = cleanPath.split("\\.");
        JsonNode current = root;
        for (String part : parts) {
            if (current == null || current.isMissingNode()) return null;
            if (current.isArray()) {
                try {
                    int idx = Integer.parseInt(part);
                    current = current.get(idx);
                } catch (NumberFormatException e) {
                    return null;
                }
            } else {
                current = current.get(part);
            }
        }
        if (current == null || current.isMissingNode() || current.isNull()) return null;
        if (current.isTextual()) return current.asText();
        if (current.isInt()) return current.asInt();
        if (current.isLong()) return current.asLong();
        if (current.isDouble() || current.isFloat()) return current.asDouble();
        if (current.isBoolean()) return current.asBoolean();
        if (current.isArray()) {
            var list = new ArrayList<>();
            current.forEach(n -> list.add(nodeToObject(n)));
            return list;
        }
        if (current.isObject()) {
            var map = new LinkedHashMap<String, Object>();
            current.fields().forEachRemaining(e -> map.put(e.getKey(), nodeToObject(e.getValue())));
            return map;
        }
        return current.asText();
    }

    private Object nodeToObject(JsonNode node) {
        if (node == null || node.isNull()) return null;
        if (node.isTextual()) return node.asText();
        if (node.isInt()) return node.asInt();
        if (node.isLong()) return node.asLong();
        if (node.isDouble()) return node.asDouble();
        if (node.isBoolean()) return node.asBoolean();
        return node.toString();
    }

    private String evaluateXPath(XPath xpath, Document doc, String expression,
                                  String defaultValue) {
        try {
            var result = xpath.evaluate(expression, doc, XPathConstants.NODESET);
            if (result instanceof NodeList nodeList && nodeList.getLength() > 0) {
                return nodeList.item(0).getTextContent();
            }
        } catch (XPathExpressionException e) {
            // Try as string evaluation
            try {
                String val = xpath.evaluate(expression, doc);
                if (val != null && !val.isEmpty()) return val;
            } catch (XPathExpressionException ex) {
                log.warn("XPath evaluation failed for '{}': {}", expression, ex.getMessage());
            }
        }
        return defaultValue;
    }

    private Object convertType(Object value, String dataType) {
        if (value == null || dataType == null) return value;
        String strValue = String.valueOf(value);
        return switch (dataType.toUpperCase()) {
            case "INTEGER", "INT" -> {
                try { yield Integer.parseInt(strValue); }
                catch (NumberFormatException e) { yield value; }
            }
            case "NUMBER", "DECIMAL", "DOUBLE" -> {
                try { yield Double.parseDouble(strValue); }
                catch (NumberFormatException e) { yield value; }
            }
            case "BOOLEAN" -> Boolean.parseBoolean(strValue);
            case "STRING" -> strValue;
            default -> value;
        };
    }

    private List<String> splitLines(String content) {
        return List.of(content.split("\\r?\\n", -1));
    }

    List<String> splitDelimited(String line, String delimiter, String escape) {
        var fields = new ArrayList<String>();
        var current = new StringBuilder();
        boolean inQuotes = false;
        char delimChar = delimiter.charAt(0);
        char escapeChar = escape.isEmpty() ? '"' : escape.charAt(0);

        for (int i = 0; i < line.length(); i++) {
            char c = line.charAt(i);
            if (inQuotes) {
                if (c == escapeChar) {
                    if (i + 1 < line.length() && line.charAt(i + 1) == escapeChar) {
                        current.append(escapeChar);
                        i++; // skip escaped quote
                    } else {
                        inQuotes = false;
                    }
                } else {
                    current.append(c);
                }
            } else {
                if (c == escapeChar) {
                    inQuotes = true;
                } else if (c == delimChar) {
                    fields.add(current.toString());
                    current.setLength(0);
                } else {
                    current.append(c);
                }
            }
        }
        fields.add(current.toString());
        return fields;
    }

    private Map<String, Object> mapDelimitedFields(List<String> values,
                                                    List<DelimitedFieldMapping> fieldMappings) {
        var record = new LinkedHashMap<String, Object>();
        if (fieldMappings == null) return record;

        for (var mapping : fieldMappings) {
            int idx = mapping.index() - 1; // 1-based to 0-based
            if (idx < 0 || idx >= values.size()) continue;

            String rawValue = values.get(idx);
            if (mapping.trimWhitespace()) {
                rawValue = rawValue.trim();
            }

            Object converted = convertType(rawValue, mapping.dataType());
            setNestedValue(record, mapping.mapTo(), converted);
        }
        return record;
    }

    /**
     * Simple NamespaceContext for XPath evaluation with configured namespace bindings.
     */
    private static class SimpleNamespaceContext implements javax.xml.namespace.NamespaceContext {
        private final Map<String, String> prefixToUri = new HashMap<>();
        private final Map<String, String> uriToPrefix = new HashMap<>();

        SimpleNamespaceContext(List<NamespaceBinding> bindings) {
            for (var binding : bindings) {
                prefixToUri.put(binding.prefix(), binding.uri());
                uriToPrefix.put(binding.uri(), binding.prefix());
            }
        }

        @Override
        public String getNamespaceURI(String prefix) {
            return prefixToUri.getOrDefault(prefix, javax.xml.XMLConstants.NULL_NS_URI);
        }

        @Override
        public String getPrefix(String namespaceURI) {
            return uriToPrefix.get(namespaceURI);
        }

        @Override
        public Iterator<String> getPrefixes(String namespaceURI) {
            String prefix = uriToPrefix.get(namespaceURI);
            return prefix != null ? List.of(prefix).iterator() : Collections.emptyIterator();
        }
    }
}
