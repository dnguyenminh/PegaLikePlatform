package vn.com.fecredit.bpm.core.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import net.jqwik.api.*;
import net.jqwik.api.constraints.*;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Rule Content Serialization Round-Trip.
 *
 * <p><b>Property 4: Rule Content Serialization Round-Trip</b> — Serialize JSONB rồi
 * deserialize phải tạo object tương đương. For any valid Rule content (ObjectNode with
 * various field types including nested objects, arrays, numbers, booleans, nulls),
 * {@code deserialize(serialize(content)).equals(content)} must hold.</p>
 *
 * <p><b>Validates: Requirements A2.1, A26.3, C1.9, C2.7, C3.6</b></p>
 */
class RuleContentSerializationPropertyTest {

    private final ObjectMapper mapper = new ObjectMapper();

    // ── Arbitraries ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> fieldNames() {
        return Arbitraries.of(
                "name", "type", "status", "version", "description",
                "shapes", "connectors", "steps", "conditions", "rows",
                "rootLayout", "sectionName", "actionButtons", "evaluationStrategy",
                "logicString", "targetProperty", "expression", "stages",
                "goal", "serviceURL", "method", "columns", "validations",
                "accessRole", "permissions", "fieldName", "fieldValue", "items"
        );
    }

    @Provide
    Arbitrary<String> stringValues() {
        return Arbitraries.strings().alpha().ofMinLength(1).ofMaxLength(50);
    }

    // ── Property: Simple ObjectNode round-trip ───────────────────────────────

    /**
     * <b>Property 4a: Simple ObjectNode serialization round-trip</b>
     *
     * <p>For any ObjectNode with string fields, serialize to JSON string then
     * deserialize back must produce an equal JsonNode.</p>
     *
     * <p><b>Validates: Requirements A2.1, A26.3</b></p>
     */
    @Property(tries = 200)
    void simpleObjectNodeRoundTrip(
            @ForAll("fieldNames") String field1,
            @ForAll("stringValues") String value1,
            @ForAll("stringValues") String value2
    ) throws JsonProcessingException {
        ObjectNode original = mapper.createObjectNode();
        original.put(field1, value1);
        original.put("extra", value2);

        // Serialize → Deserialize
        String json = mapper.writeValueAsString(original);
        JsonNode deserialized = mapper.readTree(json);

        assertThat(deserialized)
                .as("Deserialized content must equal original for fields [%s, extra]", field1)
                .isEqualTo(original);
    }

    // ── Property: Mixed-type ObjectNode round-trip ───────────────────────────

    /**
     * <b>Property 4b: Mixed-type fields serialization round-trip</b>
     *
     * <p>For any ObjectNode containing string, number, boolean, and null fields,
     * the round-trip must preserve all values and types.</p>
     *
     * <p><b>Validates: Requirements A2.1, C1.9, C2.7</b></p>
     */
    @Property(tries = 200)
    void mixedTypeFieldsRoundTrip(
            @ForAll("stringValues") String strVal,
            @ForAll @IntRange(min = -10000, max = 10000) int intVal,
            @ForAll @DoubleRange(min = -1e6, max = 1e6) double dblVal,
            @ForAll boolean boolVal
    ) throws JsonProcessingException {
        ObjectNode original = mapper.createObjectNode();
        original.put("stringField", strVal);
        original.put("intField", intVal);
        original.put("doubleField", dblVal);
        original.put("boolField", boolVal);
        original.putNull("nullField");

        String json = mapper.writeValueAsString(original);
        JsonNode deserialized = mapper.readTree(json);

        assertThat(deserialized)
                .as("Mixed-type ObjectNode round-trip must preserve all field types and values")
                .isEqualTo(original);

        // Verify individual field types are preserved
        assertThat(deserialized.get("stringField").isTextual()).isTrue();
        assertThat(deserialized.get("intField").isNumber()).isTrue();
        assertThat(deserialized.get("doubleField").isNumber()).isTrue();
        assertThat(deserialized.get("boolField").isBoolean()).isTrue();
        assertThat(deserialized.get("nullField").isNull()).isTrue();
    }

    // ── Property: Nested ObjectNode round-trip ───────────────────────────────

    /**
     * <b>Property 4c: Nested objects serialization round-trip</b>
     *
     * <p>For any ObjectNode with nested child objects (simulating Flow shapes,
     * CaseType stages, etc.), the round-trip must preserve the full tree structure.</p>
     *
     * <p><b>Validates: Requirements C1.9, C2.7, C3.6</b></p>
     */
    @Property(tries = 200)
    void nestedObjectRoundTrip(
            @ForAll("stringValues") String parentVal,
            @ForAll("stringValues") String childVal,
            @ForAll("stringValues") String grandchildVal
    ) throws JsonProcessingException {
        ObjectNode grandchild = mapper.createObjectNode();
        grandchild.put("value", grandchildVal);
        grandchild.put("level", 3);

        ObjectNode child = mapper.createObjectNode();
        child.put("value", childVal);
        child.put("level", 2);
        child.set("nested", grandchild);

        ObjectNode original = mapper.createObjectNode();
        original.put("value", parentVal);
        original.put("level", 1);
        original.set("child", child);

        String json = mapper.writeValueAsString(original);
        JsonNode deserialized = mapper.readTree(json);

        assertThat(deserialized)
                .as("Nested ObjectNode round-trip must preserve full tree structure")
                .isEqualTo(original);

        // Verify deep access still works
        assertThat(deserialized.at("/child/nested/value").asText())
                .isEqualTo(grandchildVal);
    }

    // ── Property: Array fields round-trip ────────────────────────────────────

    /**
     * <b>Property 4d: Array fields serialization round-trip</b>
     *
     * <p>For any ObjectNode containing arrays (simulating Flow connectors list,
     * DecisionTable rows, etc.), the round-trip must preserve array order and content.</p>
     *
     * <p><b>Validates: Requirements A2.1, A26.3</b></p>
     */
    @Property(tries = 200)
    void arrayFieldsRoundTrip(
            @ForAll List<@AlphaChars @StringLength(min = 1, max = 20) String> items,
            @ForAll @IntRange(min = 1, max = 50) int numericItem
    ) throws JsonProcessingException {
        ObjectNode original = mapper.createObjectNode();

        // String array
        ArrayNode stringArray = mapper.createArrayNode();
        for (String item : items) {
            stringArray.add(item);
        }
        original.set("items", stringArray);

        // Mixed array with objects
        ArrayNode mixedArray = mapper.createArrayNode();
        ObjectNode arrayObj = mapper.createObjectNode();
        arrayObj.put("id", numericItem);
        arrayObj.put("active", true);
        mixedArray.add(arrayObj);
        mixedArray.add("text-element");
        mixedArray.add(42);
        mixedArray.addNull();
        original.set("mixedItems", mixedArray);

        String json = mapper.writeValueAsString(original);
        JsonNode deserialized = mapper.readTree(json);

        assertThat(deserialized)
                .as("Array fields round-trip must preserve order and content")
                .isEqualTo(original);

        // Verify array sizes
        assertThat(deserialized.get("items").size())
                .isEqualTo(items.size());
        assertThat(deserialized.get("mixedItems").size())
                .isEqualTo(4);
    }

    // ── Property: Flow-like content round-trip ───────────────────────────────

    /**
     * <b>Property 4e: Flow-like JSONB content round-trip</b>
     *
     * <p>For any content resembling a Rule-Obj-Flow payload (shapes + connectors),
     * the round-trip must preserve the complete structure.</p>
     *
     * <p><b>Validates: Requirements A2.1, C2.7</b></p>
     */
    @Property(tries = 100)
    void flowLikeContentRoundTrip(
            @ForAll("stringValues") String shapeName,
            @ForAll @IntRange(min = 0, max = 1000) int xPos,
            @ForAll @IntRange(min = 0, max = 1000) int yPos,
            @ForAll("stringValues") String connectorLabel
    ) throws JsonProcessingException {
        ObjectNode original = mapper.createObjectNode();

        // Shapes array
        ArrayNode shapes = mapper.createArrayNode();
        ObjectNode startShape = mapper.createObjectNode();
        startShape.put("id", "start-1");
        startShape.put("type", "StartShape");
        startShape.put("x", xPos);
        startShape.put("y", yPos);
        shapes.add(startShape);

        ObjectNode assignShape = mapper.createObjectNode();
        assignShape.put("id", "assign-1");
        assignShape.put("type", "AssignmentShape");
        assignShape.put("name", shapeName);
        assignShape.put("x", xPos + 200);
        assignShape.put("y", yPos);
        shapes.add(assignShape);

        original.set("shapes", shapes);

        // Connectors array
        ArrayNode connectors = mapper.createArrayNode();
        ObjectNode connector = mapper.createObjectNode();
        connector.put("id", "conn-1");
        connector.put("fromShapeId", "start-1");
        connector.put("toShapeId", "assign-1");
        connector.put("label", connectorLabel);
        connectors.add(connector);

        original.set("connectors", connectors);

        String json = mapper.writeValueAsString(original);
        JsonNode deserialized = mapper.readTree(json);

        assertThat(deserialized)
                .as("Flow-like content round-trip must preserve shapes and connectors")
                .isEqualTo(original);
    }
}
