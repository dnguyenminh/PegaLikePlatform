package vn.com.fecredit.bpm.core.ui;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import net.jqwik.api.*;
import net.jqwik.api.constraints.IntRange;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-based tests for UIManifest serialization.
 *
 * Validates: Requirements 0.2.4, 0.2.6
 */
class UIManifestPropertyTest {

    private final ObjectMapper mapper = new ObjectMapper();

    /**
     * Property 1: UIManifest round-trips through Jackson serialize/deserialize correctly.
     * PortalType must survive the round-trip with the correct enum value.
     *
     * Validates: Requirements 0.2.6
     */
    @Property(tries = 100)
    void uiManifestRoundTrip(
            @ForAll("moduleDescriptors") UIManifest.ModuleDescriptor descriptor
    ) throws Exception {
        var manifest = new UIManifest(List.of(descriptor), descriptor.navItems());

        String json = mapper.writeValueAsString(manifest);
        UIManifest deserialized = mapper.readValue(json, UIManifest.class);

        assertThat(deserialized.modules()).hasSize(1);
        UIManifest.ModuleDescriptor result = deserialized.modules().get(0);

        assertThat(result.moduleId()).isEqualTo(descriptor.moduleId());
        assertThat(result.displayName()).isEqualTo(descriptor.displayName());
        assertThat(result.order()).isEqualTo(descriptor.order());
        assertThat(result.portalType()).isEqualTo(descriptor.portalType());
    }

    /**
     * Property 2: PortalType serializes as string "STUDIO" or "OPERATOR", never as ordinal (0 or 1).
     *
     * Validates: Requirements 0.2.4
     */
    @Property(tries = 100)
    void portalTypeSerializesAsString(
            @ForAll("moduleDescriptors") UIManifest.ModuleDescriptor descriptor
    ) throws Exception {
        String json = mapper.writeValueAsString(descriptor);
        JsonNode node = mapper.readTree(json);

        JsonNode portalTypeNode = node.get("portalType");
        assertThat(portalTypeNode).isNotNull();
        assertThat(portalTypeNode.isTextual())
                .as("portalType must be a string, not an ordinal integer")
                .isTrue();
        assertThat(portalTypeNode.asText())
                .isIn("STUDIO", "OPERATOR");
        assertThat(portalTypeNode.isInt())
                .as("portalType must NOT be serialized as ordinal integer")
                .isFalse();
    }

    @Provide
    Arbitrary<UIManifest.ModuleDescriptor> moduleDescriptors() {
        Arbitrary<String> ids = Arbitraries.strings().alpha().ofMinLength(1).ofMaxLength(20);
        Arbitrary<Integer> orders = Arbitraries.integers().between(1, 100);
        Arbitrary<UIModule.PortalType> portalTypes = Arbitraries.of(UIModule.PortalType.class);

        return Combinators.combine(ids, ids, ids, orders, portalTypes)
                .as((moduleId, displayName, icon, order, portalType) ->
                        new UIManifest.ModuleDescriptor(
                                moduleId,
                                displayName,
                                icon,
                                order,
                                "/ui/modules/" + moduleId + "/",
                                moduleId + "-module.js",
                                List.of(),
                                List.of(),
                                portalType
                        )
                );
    }
}
