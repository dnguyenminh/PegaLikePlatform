package vn.com.fecredit.bpm.ui.dx;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;

import java.util.*;

/**
 * Property 30: DX API Metadata-Data Consistency.
 * Every propertyRef in metadata must have a corresponding key in the data map.
 *
 * <p><b>Validates: Requirements G18.1, G18.2, E3.4</b>
 */
class DXApiMetadataDataConsistencyPropertyTest {

    private final DXService dxService = new DXService();

    /**
     * When data contains all fields referenced by metadata, filtered data has all refs.
     */
    @Property(tries = 100)
    @Label("P30a: Metadata propertyRefs present in data map when data is complete")
    void metadataPropertyRefsInDataMap(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String viewName) {

        // Build complete data map with all expected fields
        var data = Map.<String, Object>of(
                "customerName", "Test Customer",
                "email", "test@example.com",
                "status", "Open"
        );

        var response = dxService.resolveView(viewName, data);

        // Every propertyRef in metadata should have a key in data
        response.metadata().sections().stream()
                .flatMap(s -> s.fields().stream())
                .map(DXMetadata.DXField::propertyRef)
                .forEach(ref -> {
                    assert response.data().containsKey(ref) :
                            "propertyRef '%s' missing from data map".formatted(ref);
                });
    }

    /**
     * Empty data map results in empty filtered data.
     */
    @Property(tries = 100)
    @Label("P30b: Empty data produces empty filtered data")
    void emptyDataProducesEmptyFilteredData(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String viewName) {

        var response = dxService.resolveView(viewName, Map.of());
        assert response.data().isEmpty() : "Filtered data should be empty when input is empty";
    }

    /**
     * Response always has non-null metadata, data, and actions.
     */
    @Property(tries = 100)
    @Label("P30c: Response always has non-null metadata, data, actions")
    void responseAlwaysHasNonNullParts(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String viewName) {

        var response = dxService.resolveView(viewName, Map.of());
        assert response.metadata() != null : "Metadata should not be null";
        assert response.data() != null : "Data should not be null";
        assert response.actions() != null : "Actions should not be null";
    }
}
