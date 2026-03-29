package vn.com.fecredit.bpm.integration.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import org.mockito.Mockito;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

/**
 * Property-Based Test for JSON Mapping Round-Trip.
 *
 * <p><b>Property 8: JSON Mapping Round-Trip</b> — For any valid clipboard data,
 * {@code parse(map(data))} must produce data equivalent to the original.
 * (Rule-Map-JSON → Rule-Parse-JSON round-trip)
 *
 * <p><b>Validates: Requirements A26.3</b>
 */
class JsonMappingRoundTripPropertyTest {

    private static final ObjectMapper OBJECT_MAPPER = new ObjectMapper();
    private static final String RULE_NAME = "RoundTripTest";
    private static final String CLASS_NAME = "Data-Test";

    /**
     * Property 8: JSON Mapping Round-Trip — parse(map(data)) must produce
     * data equivalent to the original clipboard data.
     *
     * <p><b>Validates: Requirements A26.3</b>
     */
    @Property(tries = 100)
    void parseOfMapProducesEquivalentData(
            @ForAll("clipboardEntries") List<ClipboardEntry> entries
    ) throws Exception {
        // Skip empty — no mappings means trivially empty result
        Assume.that(!entries.isEmpty());

        // Build clipboard data from generated entries
        var clipboardData = new LinkedHashMap<String, Object>();
        for (var entry : entries) {
            clipboardData.put(entry.key(), entry.value());
        }

        // Build symmetric mapping/parse definitions from the same keys
        var mapDefinitionJson = buildMapDefinition(entries);
        var parseDefinitionJson = buildParseDefinition(entries);

        // Mock RuleRepository
        RuleRepository ruleRepository = Mockito.mock(RuleRepository.class);
        mockRule(ruleRepository, "Rule-Map-JSON", mapDefinitionJson);
        mockRule(ruleRepository, "Rule-Parse-JSON", parseDefinitionJson);

        var service = new MappingParsingServiceImpl(ruleRepository, OBJECT_MAPPER);

        // Round-trip: map → JSON string → parse back
        String json = service.mapToJson(clipboardData, RULE_NAME, CLASS_NAME);
        Map<String, Object> roundTripped = service.parseJson(json, RULE_NAME, CLASS_NAME);

        // Verify equivalence: every original entry must be present with equivalent value
        for (var entry : entries) {
            Object original = clipboardData.get(entry.key());
            Object parsed = roundTripped.get(entry.key());
            assertThat(parsed)
                    .as("Round-trip for key '%s': original=%s", entry.key(), original)
                    .isNotNull();
            // Compare as strings since JSON serialization may change numeric types
            assertThat(String.valueOf(parsed))
                    .as("Round-trip value for key '%s'", entry.key())
                    .isEqualTo(String.valueOf(original));
        }
    }

    // ── Data carrier ───────────────────────────────────────────────────────

    record ClipboardEntry(String key, Object value) {}

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<List<ClipboardEntry>> clipboardEntries() {
        // Generate 1-8 entries with unique keys and simple values
        var keyArb = Arbitraries.strings()
                .alpha()
                .ofMinLength(2)
                .ofMaxLength(12)
                .map(String::toLowerCase);

        var valueArb = Arbitraries.oneOf(
                Arbitraries.strings().alpha().ofMinLength(1).ofMaxLength(20).map(s -> (Object) s),
                Arbitraries.integers().between(0, 99999).map(i -> (Object) i),
                Arbitraries.of(true, false).map(b -> (Object) b)
        );

        return Combinators.combine(keyArb, valueArb)
                .as(ClipboardEntry::new)
                .list()
                .ofMinSize(1)
                .ofMaxSize(8)
                .uniqueElements(ClipboardEntry::key);
    }

    // ── Helpers ────────────────────────────────────────────────────────────

    /**
     * Build a Rule-Map-JSON definition that maps each clipboard key to a
     * flat JSON path with the same name.
     */
    private JsonNode buildMapDefinition(List<ClipboardEntry> entries) throws Exception {
        var mappings = new ArrayList<Map<String, String>>();
        for (var entry : entries) {
            mappings.add(Map.of(
                    "jsonPath", entry.key(),
                    "clipboardProperty", entry.key(),
                    "dataType", "STRING"
            ));
        }
        var def = Map.of(
                "rootClass", CLASS_NAME,
                "mappingDirection", "CLIPBOARD_TO_JSON",
                "mappings", mappings,
                "nullHandling", "OMIT",
                "prettyPrint", false
        );
        return OBJECT_MAPPER.valueToTree(def);
    }

    /**
     * Build a Rule-Parse-JSON definition that maps each JSON key back to
     * the same clipboard property name.
     */
    private JsonNode buildParseDefinition(List<ClipboardEntry> entries) throws Exception {
        var mappings = new ArrayList<Map<String, String>>();
        for (var entry : entries) {
            mappings.add(Map.of(
                    "jsonPath", entry.key(),
                    "mapTo", entry.key(),
                    "dataType", "STRING"
            ));
        }
        var def = Map.of(
                "rootClass", CLASS_NAME,
                "mappings", mappings,
                "strictMode", false,
                "arrayHandling", "FIRST_ELEMENT"
        );
        return OBJECT_MAPPER.valueToTree(def);
    }

    private void mockRule(RuleRepository repo, String ruleType, JsonNode content) {
        var rule = new Rule();
        rule.setId(UUID.randomUUID());
        rule.setRuleType(ruleType);
        rule.setName(RULE_NAME);
        rule.setAppliesTo(CLASS_NAME);
        rule.setVersion("01.01.01");
        rule.setStatus(RuleStatus.AVAILABLE);
        rule.setContent(content);

        when(repo.findForResolutionNoTenant(
                eq(ruleType), eq(RULE_NAME), eq(CLASS_NAME), anyList()))
                .thenReturn(List.of(rule));
    }
}
