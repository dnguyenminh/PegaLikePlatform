package vn.com.fecredit.bpm.integration.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.util.*;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MappingParsingServiceImplTest {

    @Mock
    private RuleRepository ruleRepository;

    private ObjectMapper objectMapper;
    private MappingParsingServiceImpl service;

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        service = new MappingParsingServiceImpl(ruleRepository, objectMapper);
    }

    private Rule createRule(String ruleType, String name, String appliesTo, JsonNode content) {
        var rule = new Rule();
        rule.setId(UUID.randomUUID());
        rule.setRuleType(ruleType);
        rule.setName(name);
        rule.setAppliesTo(appliesTo);
        rule.setVersion("01.01.01");
        rule.setStatus(RuleStatus.AVAILABLE);
        rule.setContent(content);
        return rule;
    }

    private void mockRuleResolution(String ruleType, String name, String className, JsonNode content) {
        var rule = createRule(ruleType, name, className, content);
        when(ruleRepository.findForResolutionNoTenant(
            eq(ruleType), eq(name), eq(className), anyList()))
            .thenReturn(List.of(rule));
    }

    // ========== Rule-Map-JSON Tests ==========

    @Nested
    @DisplayName("Rule-Map-JSON: Clipboard → JSON")
    class MapToJsonTests {

        @Test
        @DisplayName("maps flat clipboard properties to JSON paths")
        void mapsFlatProperties() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootClass": "Data-Customer",
                    "mappingDirection": "CLIPBOARD_TO_JSON",
                    "mappings": [
                        {"jsonPath": "customer.name", "clipboardProperty": "fullName", "dataType": "STRING"},
                        {"jsonPath": "customer.age", "clipboardProperty": "age", "dataType": "NUMBER"}
                    ],
                    "nullHandling": "OMIT",
                    "prettyPrint": false
                }
                """);
            mockRuleResolution("Rule-Map-JSON", "MapCustomer", "Data-Customer", content);

            var clipboard = Map.<String, Object>of("fullName", "John Doe", "age", 30);
            String json = service.mapToJson(clipboard, "MapCustomer", "Data-Customer");

            var result = objectMapper.readTree(json);
            assertThat(result.at("/customer/name").asText()).isEqualTo("John Doe");
            assertThat(result.at("/customer/age").asInt()).isEqualTo(30);
        }

        @Test
        @DisplayName("maps nested clipboard properties to JSON")
        void mapsNestedProperties() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootClass": "Data-Order",
                    "mappingDirection": "CLIPBOARD_TO_JSON",
                    "mappings": [
                        {"jsonPath": "order.id", "clipboardProperty": "orderId", "dataType": "STRING"},
                        {"jsonPath": "order.address.city", "clipboardProperty": "shipping.city", "dataType": "STRING"}
                    ],
                    "nullHandling": "OMIT",
                    "prettyPrint": false
                }
                """);
            mockRuleResolution("Rule-Map-JSON", "MapOrder", "Data-Order", content);

            var clipboard = new LinkedHashMap<String, Object>();
            clipboard.put("orderId", "ORD-001");
            clipboard.put("shipping", Map.of("city", "Hanoi"));

            String json = service.mapToJson(clipboard, "MapOrder", "Data-Order");
            var result = objectMapper.readTree(json);
            assertThat(result.at("/order/id").asText()).isEqualTo("ORD-001");
            assertThat(result.at("/order/address/city").asText()).isEqualTo("Hanoi");
        }

        @Test
        @DisplayName("handles null values with INCLUDE_NULL strategy")
        void handlesNullInclude() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootClass": "Data-Test",
                    "mappingDirection": "CLIPBOARD_TO_JSON",
                    "mappings": [
                        {"jsonPath": "name", "clipboardProperty": "name", "dataType": "STRING"},
                        {"jsonPath": "email", "clipboardProperty": "email", "dataType": "STRING"}
                    ],
                    "nullHandling": "INCLUDE_NULL",
                    "prettyPrint": false
                }
                """);
            mockRuleResolution("Rule-Map-JSON", "MapTest", "Data-Test", content);

            var clipboard = new HashMap<String, Object>();
            clipboard.put("name", "Alice");
            clipboard.put("email", null);

            String json = service.mapToJson(clipboard, "MapTest", "Data-Test");
            var result = objectMapper.readTree(json);
            assertThat(result.at("/name").asText()).isEqualTo("Alice");
            assertThat(result.has("email")).isTrue();
            assertThat(result.get("email").isNull()).isTrue();
        }

        @Test
        @DisplayName("handles null values with OMIT strategy")
        void handlesNullOmit() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootClass": "Data-Test",
                    "mappingDirection": "CLIPBOARD_TO_JSON",
                    "mappings": [
                        {"jsonPath": "name", "clipboardProperty": "name", "dataType": "STRING"},
                        {"jsonPath": "email", "clipboardProperty": "missingProp", "dataType": "STRING"}
                    ],
                    "nullHandling": "OMIT",
                    "prettyPrint": false
                }
                """);
            mockRuleResolution("Rule-Map-JSON", "MapOmit", "Data-Test", content);

            var clipboard = Map.<String, Object>of("name", "Bob");
            String json = service.mapToJson(clipboard, "MapOmit", "Data-Test");
            var result = objectMapper.readTree(json);
            assertThat(result.has("name")).isTrue();
            assertThat(result.has("email")).isFalse();
        }

        @Test
        @DisplayName("throws MappingException when rule not found")
        void throwsWhenRuleNotFound() {
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                .thenReturn(List.of());

            assertThatThrownBy(() -> service.mapToJson(Map.of(), "Missing", "Data-X"))
                .isInstanceOf(MappingException.class)
                .hasMessageContaining("Rule not found");
        }
    }

    // ========== Rule-Parse-JSON Tests ==========

    @Nested
    @DisplayName("Rule-Parse-JSON: JSON → Clipboard")
    class ParseJsonTests {

        @Test
        @DisplayName("parses flat JSON to clipboard properties")
        void parsesFlatJson() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootClass": "Data-Customer",
                    "mappings": [
                        {"jsonPath": "name", "mapTo": "customerName", "dataType": "STRING"},
                        {"jsonPath": "age", "mapTo": "customerAge", "dataType": "INTEGER"}
                    ],
                    "strictMode": false,
                    "arrayHandling": "FIRST_ELEMENT"
                }
                """);
            mockRuleResolution("Rule-Parse-JSON", "ParseCustomer", "Data-Customer", content);

            String json = """
                {"name": "Jane Doe", "age": 25}
                """;
            var result = service.parseJson(json, "ParseCustomer", "Data-Customer");

            assertThat(result).containsEntry("customerName", "Jane Doe");
            assertThat(result).containsEntry("customerAge", 25);
        }

        @Test
        @DisplayName("parses nested JSON paths")
        void parsesNestedJson() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootClass": "Data-Order",
                    "mappings": [
                        {"jsonPath": "order.id", "mapTo": "orderId", "dataType": "STRING"},
                        {"jsonPath": "order.total", "mapTo": "amount", "dataType": "NUMBER"},
                        {"jsonPath": "order.customer.email", "mapTo": "contact.email", "dataType": "STRING"}
                    ],
                    "strictMode": false,
                    "arrayHandling": "FIRST_ELEMENT"
                }
                """);
            mockRuleResolution("Rule-Parse-JSON", "ParseOrder", "Data-Order", content);

            String json = """
                {"order": {"id": "ORD-100", "total": 99.95, "customer": {"email": "test@example.com"}}}
                """;
            var result = service.parseJson(json, "ParseOrder", "Data-Order");

            assertThat(result).containsEntry("orderId", "ORD-100");
            assertThat(result).containsEntry("amount", 99.95);
            @SuppressWarnings("unchecked")
            var contact = (Map<String, Object>) result.get("contact");
            assertThat(contact).containsEntry("email", "test@example.com");
        }

        @Test
        @DisplayName("applies default values when path not found")
        void appliesDefaults() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootClass": "Data-Test",
                    "mappings": [
                        {"jsonPath": "name", "mapTo": "name", "dataType": "STRING", "defaultValue": null},
                        {"jsonPath": "missing.path", "mapTo": "fallback", "dataType": "STRING", "defaultValue": "N/A"}
                    ],
                    "strictMode": false,
                    "arrayHandling": "FIRST_ELEMENT"
                }
                """);
            mockRuleResolution("Rule-Parse-JSON", "ParseDefaults", "Data-Test", content);

            var result = service.parseJson("{\"name\": \"Test\"}", "ParseDefaults", "Data-Test");
            assertThat(result).containsEntry("name", "Test");
            assertThat(result).containsEntry("fallback", "N/A");
        }

        @Test
        @DisplayName("strict mode throws on missing path")
        void strictModeThrows() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootClass": "Data-Test",
                    "mappings": [
                        {"jsonPath": "required.field", "mapTo": "value", "dataType": "STRING"}
                    ],
                    "strictMode": true,
                    "arrayHandling": "FIRST_ELEMENT"
                }
                """);
            mockRuleResolution("Rule-Parse-JSON", "ParseStrict", "Data-Test", content);

            assertThatThrownBy(() -> service.parseJson("{}", "ParseStrict", "Data-Test"))
                .isInstanceOf(MappingException.class)
                .hasMessageContaining("Strict mode");
        }

        @Test
        @DisplayName("throws on invalid JSON input")
        void throwsOnInvalidJson() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootClass": "Data-Test",
                    "mappings": [],
                    "strictMode": false,
                    "arrayHandling": "FIRST_ELEMENT"
                }
                """);
            mockRuleResolution("Rule-Parse-JSON", "ParseInvalid", "Data-Test", content);

            assertThatThrownBy(() -> service.parseJson("not-json{", "ParseInvalid", "Data-Test"))
                .isInstanceOf(MappingException.class)
                .hasMessageContaining("Invalid JSON");
        }
    }

    // ========== Rule-Parse-XML Tests ==========

    @Nested
    @DisplayName("Rule-Parse-XML: XPath → Clipboard")
    class ParseXmlTests {

        @Test
        @DisplayName("parses XML with XPath mappings")
        void parsesXmlWithXPath() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootElementName": "customer",
                    "mappings": [
                        {"xpath": "/customer/name", "mapTo": "customerName", "dataType": "STRING"},
                        {"xpath": "/customer/age", "mapTo": "customerAge", "dataType": "INTEGER"}
                    ],
                    "stripNamespaces": true
                }
                """);
            mockRuleResolution("Rule-Parse-XML", "ParseCustomerXml", "Data-Customer", content);

            String xml = """
                <customer>
                    <name>John Smith</name>
                    <age>35</age>
                </customer>
                """;
            var result = service.parseXml(xml, "ParseCustomerXml", "Data-Customer");

            assertThat(result).containsEntry("customerName", "John Smith");
            assertThat(result).containsEntry("customerAge", 35);
        }

        @Test
        @DisplayName("parses nested XML elements")
        void parsesNestedXml() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootElementName": "order",
                    "mappings": [
                        {"xpath": "/order/id", "mapTo": "orderId", "dataType": "STRING"},
                        {"xpath": "/order/shipping/city", "mapTo": "address.city", "dataType": "STRING"},
                        {"xpath": "/order/shipping/zip", "mapTo": "address.zip", "dataType": "STRING"}
                    ],
                    "stripNamespaces": true
                }
                """);
            mockRuleResolution("Rule-Parse-XML", "ParseOrderXml", "Data-Order", content);

            String xml = """
                <order>
                    <id>ORD-200</id>
                    <shipping>
                        <city>HCMC</city>
                        <zip>70000</zip>
                    </shipping>
                </order>
                """;
            var result = service.parseXml(xml, "ParseOrderXml", "Data-Order");

            assertThat(result).containsEntry("orderId", "ORD-200");
            @SuppressWarnings("unchecked")
            var address = (Map<String, Object>) result.get("address");
            assertThat(address).containsEntry("city", "HCMC");
            assertThat(address).containsEntry("zip", "70000");
        }

        @Test
        @DisplayName("applies default value when XPath not found")
        void appliesDefaultOnMissingXPath() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootElementName": "data",
                    "mappings": [
                        {"xpath": "/data/exists", "mapTo": "found", "dataType": "STRING"},
                        {"xpath": "/data/missing", "mapTo": "notFound", "dataType": "STRING", "defaultValue": "DEFAULT"}
                    ],
                    "stripNamespaces": true
                }
                """);
            mockRuleResolution("Rule-Parse-XML", "ParseXmlDefault", "Data-Test", content);

            String xml = "<data><exists>yes</exists></data>";
            var result = service.parseXml(xml, "ParseXmlDefault", "Data-Test");

            assertThat(result).containsEntry("found", "yes");
            assertThat(result).containsEntry("notFound", "DEFAULT");
        }

        @Test
        @DisplayName("throws MappingException on malformed XML")
        void throwsOnMalformedXml() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "rootElementName": "data",
                    "mappings": [
                        {"xpath": "/data/name", "mapTo": "name", "dataType": "STRING"}
                    ],
                    "stripNamespaces": true
                }
                """);
            mockRuleResolution("Rule-Parse-XML", "ParseBadXml", "Data-Test", content);

            assertThatThrownBy(() -> service.parseXml("<unclosed>", "ParseBadXml", "Data-Test"))
                .isInstanceOf(MappingException.class)
                .hasMessageContaining("Failed to parse XML");
        }
    }

    // ========== Rule-Parse-Delimited Tests ==========

    @Nested
    @DisplayName("Rule-Parse-Delimited: CSV → Clipboard")
    class ParseDelimitedTests {

        @Test
        @DisplayName("parses CSV with header row")
        void parsesCsvWithHeader() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "delimiter": ",",
                    "escapeCharacter": "\\"",
                    "encoding": "UTF-8",
                    "hasHeader": true,
                    "fields": [
                        {"index": 1, "headerName": "Name", "mapTo": "name", "dataType": "STRING", "trimWhitespace": true},
                        {"index": 2, "headerName": "Age", "mapTo": "age", "dataType": "INTEGER", "trimWhitespace": true},
                        {"index": 3, "headerName": "City", "mapTo": "city", "dataType": "STRING", "trimWhitespace": true}
                    ],
                    "skipLines": 0,
                    "maxRecords": 0,
                    "stopOnError": false
                }
                """);
            mockRuleResolution("Rule-Parse-Delimited", "ParseCSV", "Data-Import", content);

            String csv = "Name,Age,City\nAlice,30,Hanoi\nBob,25,HCMC";
            var result = service.parseDelimited(csv, "ParseCSV", "Data-Import");

            assertThat(result).hasSize(2);
            assertThat(result.get(0)).containsEntry("name", "Alice");
            assertThat(result.get(0)).containsEntry("age", 30);
            assertThat(result.get(0)).containsEntry("city", "Hanoi");
            assertThat(result.get(1)).containsEntry("name", "Bob");
            assertThat(result.get(1)).containsEntry("age", 25);
        }

        @Test
        @DisplayName("parses TSV (tab-delimited)")
        void parsesTsv() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "delimiter": "\\t",
                    "escapeCharacter": "\\"",
                    "hasHeader": false,
                    "fields": [
                        {"index": 1, "mapTo": "id", "dataType": "STRING", "trimWhitespace": true},
                        {"index": 2, "mapTo": "value", "dataType": "NUMBER", "trimWhitespace": true}
                    ],
                    "skipLines": 0,
                    "maxRecords": 0,
                    "stopOnError": false
                }
                """);
            mockRuleResolution("Rule-Parse-Delimited", "ParseTSV", "Data-Import", content);

            String tsv = "ID001\t100.5\nID002\t200.75";
            var result = service.parseDelimited(tsv, "ParseTSV", "Data-Import");

            assertThat(result).hasSize(2);
            assertThat(result.get(0)).containsEntry("id", "ID001");
            assertThat(result.get(0)).containsEntry("value", 100.5);
        }

        @Test
        @DisplayName("handles quoted fields with embedded delimiters")
        void handlesQuotedFields() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "delimiter": ",",
                    "escapeCharacter": "\\"",
                    "hasHeader": false,
                    "fields": [
                        {"index": 1, "mapTo": "name", "dataType": "STRING", "trimWhitespace": false},
                        {"index": 2, "mapTo": "address", "dataType": "STRING", "trimWhitespace": false}
                    ],
                    "skipLines": 0,
                    "maxRecords": 0,
                    "stopOnError": false
                }
                """);
            mockRuleResolution("Rule-Parse-Delimited", "ParseQuoted", "Data-Import", content);

            String csv = "Alice,\"123 Main St, Apt 4\"";
            var result = service.parseDelimited(csv, "ParseQuoted", "Data-Import");

            assertThat(result).hasSize(1);
            assertThat(result.get(0)).containsEntry("name", "Alice");
            assertThat(result.get(0)).containsEntry("address", "123 Main St, Apt 4");
        }

        @Test
        @DisplayName("respects maxRecords limit")
        void respectsMaxRecords() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "delimiter": ",",
                    "escapeCharacter": "\\"",
                    "hasHeader": false,
                    "fields": [
                        {"index": 1, "mapTo": "name", "dataType": "STRING", "trimWhitespace": true}
                    ],
                    "skipLines": 0,
                    "maxRecords": 2,
                    "stopOnError": false
                }
                """);
            mockRuleResolution("Rule-Parse-Delimited", "ParseMax", "Data-Import", content);

            String csv = "Alice\nBob\nCharlie\nDave";
            var result = service.parseDelimited(csv, "ParseMax", "Data-Import");

            assertThat(result).hasSize(2);
        }

        @Test
        @DisplayName("skips lines as configured")
        void skipsLines() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "delimiter": ",",
                    "escapeCharacter": "\\"",
                    "hasHeader": false,
                    "fields": [
                        {"index": 1, "mapTo": "name", "dataType": "STRING", "trimWhitespace": true}
                    ],
                    "skipLines": 2,
                    "maxRecords": 0,
                    "stopOnError": false
                }
                """);
            mockRuleResolution("Rule-Parse-Delimited", "ParseSkip", "Data-Import", content);

            String csv = "Comment line 1\nComment line 2\nAlice\nBob";
            var result = service.parseDelimited(csv, "ParseSkip", "Data-Import");

            assertThat(result).hasSize(2);
            assertThat(result.get(0)).containsEntry("name", "Alice");
        }

        @Test
        @DisplayName("returns empty list for blank content")
        void returnsEmptyForBlank() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "delimiter": ",",
                    "escapeCharacter": "\\"",
                    "hasHeader": false,
                    "fields": [
                        {"index": 1, "mapTo": "name", "dataType": "STRING", "trimWhitespace": true}
                    ],
                    "skipLines": 0,
                    "maxRecords": 0,
                    "stopOnError": false
                }
                """);
            mockRuleResolution("Rule-Parse-Delimited", "ParseEmpty", "Data-Import", content);

            var result = service.parseDelimited("", "ParseEmpty", "Data-Import");
            assertThat(result).isEmpty();
        }

        @Test
        @DisplayName("parses pipe-delimited content")
        void parsesPipeDelimited() throws Exception {
            var content = objectMapper.readTree("""
                {
                    "delimiter": "|",
                    "escapeCharacter": "\\"",
                    "hasHeader": false,
                    "fields": [
                        {"index": 1, "mapTo": "code", "dataType": "STRING", "trimWhitespace": true},
                        {"index": 2, "mapTo": "desc", "dataType": "STRING", "trimWhitespace": true}
                    ],
                    "skipLines": 0,
                    "maxRecords": 0,
                    "stopOnError": false
                }
                """);
            mockRuleResolution("Rule-Parse-Delimited", "ParsePipe", "Data-Import", content);

            String data = "A001|Widget Alpha\nB002|Widget Beta";
            var result = service.parseDelimited(data, "ParsePipe", "Data-Import");

            assertThat(result).hasSize(2);
            assertThat(result.get(0)).containsEntry("code", "A001");
            assertThat(result.get(0)).containsEntry("desc", "Widget Alpha");
        }
    }
}
