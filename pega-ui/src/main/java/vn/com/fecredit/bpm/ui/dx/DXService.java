package vn.com.fecredit.bpm.ui.dx;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.lang.Nullable;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.ui.domain.ui.SectionDefinition;
import vn.com.fecredit.bpm.ui.engine.UIEngine;

import java.util.*;

/**
 * Constellation DX API service.
 * Resolves view metadata + loads case data + resolves available actions.
 *
 * <p>Implements the Constellation DX pattern: metadata + data + actions in one response,
 * separating UI rendering logic from business data.
 */
@Service
public class DXService {

    private static final Logger log = LoggerFactory.getLogger(DXService.class);
    private static final TypeReference<List<Map<String, Object>>> LIST_MAP_TYPE = new TypeReference<>() {};

    private final UIEngine uiEngine;
    private final ObjectMapper objectMapper;
    private final Optional<CaseDataProvider> caseDataProvider;
    private final Optional<FlowActionExecutor> flowActionExecutor;

    public DXService(UIEngine uiEngine,
                     ObjectMapper objectMapper,
                     Optional<CaseDataProvider> caseDataProvider,
                     Optional<FlowActionExecutor> flowActionExecutor) {
        this.uiEngine = uiEngine;
        this.objectMapper = objectMapper;
        this.caseDataProvider = caseDataProvider;
        this.flowActionExecutor = flowActionExecutor;
    }

    /**
     * No-arg constructor for backward compatibility with existing property tests.
     */
    public DXService() {
        this.uiEngine = null;
        this.objectMapper = new ObjectMapper();
        this.caseDataProvider = Optional.empty();
        this.flowActionExecutor = Optional.empty();
    }

    /**
     * Build a complete DX view response: metadata + data + actions.
     * Used by GET /api/dx/view/{name}?caseId=...
     */
    public DXViewResponse buildViewResponse(String viewName, @Nullable String caseId) {
        var metadata = buildMetadata(viewName);
        var caseData = loadCaseData(caseId);
        var filteredData = filterDataForView(metadata, caseData);
        var actions = resolveActions(viewName);
        return new DXViewResponse(metadata, filteredData, actions);
    }

    /**
     * Resolve a view by name with provided data (no case lookup).
     * Backward-compatible with existing callers and property tests.
     */
    public DXViewResponse resolveView(String viewName, Map<String, Object> caseData) {
        var metadata = buildMetadata(viewName);
        var filteredData = filterDataForView(metadata, caseData);
        var actions = resolveActions(viewName);
        return new DXViewResponse(metadata, filteredData, actions);
    }

    /**
     * Submit form data, execute flow action, return next view.
     * Used by POST /api/dx/case/{id}/view
     */
    public DXViewResponse submitAndGetNextView(String caseId, DXSubmitRequest request) {
        // 1. Load existing case data
        var existingData = loadCaseData(caseId);

        // 2. Merge submitted form data
        var merged = new HashMap<>(existingData);
        if (request.formData() != null) {
            merged.putAll(request.formData());
        }

        // 3. Update case data
        caseDataProvider.ifPresent(p -> p.updateCaseData(caseId, merged));

        // 4. Execute flow action and determine next view
        String nextView = "confirm";
        if (request.flowAction() != null && flowActionExecutor.isPresent()) {
            var result = flowActionExecutor.get()
                    .executeAction(caseId, request.flowAction(), merged);
            if (result != null) {
                nextView = result;
            }
        }

        // 5. Reload case data (may have changed during flow action)
        var updatedData = caseDataProvider.map(p -> p.getCaseData(caseId).orElse(merged))
                .orElse(merged);

        return resolveView(nextView, updatedData);
    }

    /**
     * Submit form data for a case view action (backward-compatible).
     */
    public DXViewResponse submitView(String caseId, DXSubmitRequest request,
                                      Map<String, Object> existingData) {
        var merged = new HashMap<>(existingData);
        if (request.formData() != null) {
            merged.putAll(request.formData());
        }
        return resolveView("confirm", merged);
    }

    // ─── Internal Methods ────────────────────────────────────

    DXMetadata buildMetadata(String viewName) {
        // Try to resolve from UIEngine (section_definition table) first
        if (uiEngine != null) {
            var resolved = resolveFromSectionDefinition(viewName);
            if (resolved != null) return resolved;
        }
        // Fallback: generate default metadata
        return buildDefaultMetadata(viewName);
    }

    @Nullable
    private DXMetadata resolveFromSectionDefinition(String viewName) {
        // Try exact name match across all classes
        var sections = uiEngine.listSections().stream()
                .filter(s -> viewName.equals(s.getName()))
                .toList();
        if (sections.isEmpty()) return null;

        var section = sections.getFirst();
        return parseSectionToMetadata(section);
    }

    private DXMetadata parseSectionToMetadata(SectionDefinition section) {
        try {
            var layoutNode = objectMapper.readTree(section.getLayoutJson());
            var fields = new ArrayList<DXMetadata.DXField>();

            // Extract fields from layout JSON children
            if (layoutNode.has("children")) {
                for (var child : layoutNode.get("children")) {
                    var type = child.has("type") ? child.get("type").asText() : "TextInput";
                    var config = child.has("config") ? child.get("config") : child;
                    var property = config.has("property") ? config.get("property").asText() : "";
                    var label = config.has("label") ? config.get("label").asText() : property;
                    var required = config.has("required") && config.get("required").asBoolean();
                    var readOnly = config.has("readOnly") && config.get("readOnly").asBoolean();

                    if (!property.isEmpty()) {
                        // Strip leading dot for propertyRef key
                        var ref = property.startsWith(".") ? property.substring(1) : property;
                        fields.add(new DXMetadata.DXField(ref, label, type, required, readOnly));
                    }
                }
            }

            var layout = layoutNode.has("layout") ? layoutNode.get("layout").asText() : "SINGLE_COLUMN";
            var dxSection = new DXMetadata.DXSection(
                    section.getSectionType() != null ? section.getSectionType() : "Details",
                    fields
            );

            // Parse actions from section if available
            return new DXMetadata(section.getName(), layout, List.of(dxSection));
        } catch (Exception e) {
            log.warn("Failed to parse section layout for {}: {}", section.getName(), e.getMessage());
            return null;
        }
    }

    private DXMetadata buildDefaultMetadata(String viewName) {
        var fields = List.of(
                new DXMetadata.DXField("customerName", "Customer Name", "TextInput", true, false),
                new DXMetadata.DXField("email", "Email", "TextInput", true, false),
                new DXMetadata.DXField("status", "Status", "TextInput", false, true)
        );
        var section = new DXMetadata.DXSection("Details", fields);
        return new DXMetadata(viewName, "SINGLE_COLUMN", List.of(section));
    }

    Map<String, Object> filterDataForView(DXMetadata metadata, Map<String, Object> caseData) {
        if (caseData == null || caseData.isEmpty()) return Map.of();
        var result = new LinkedHashMap<String, Object>();
        metadata.sections().stream()
                .flatMap(s -> s.fields().stream())
                .map(DXMetadata.DXField::propertyRef)
                .forEach(ref -> {
                    if (caseData.containsKey(ref)) {
                        result.put(ref, caseData.get(ref));
                    }
                });
        return result;
    }

    List<DXAction> resolveActions(String viewName) {
        // Try to resolve from UIEngine section actions
        if (uiEngine != null) {
            var actions = resolveActionsFromSection(viewName);
            if (actions != null && !actions.isEmpty()) return actions;
        }
        // Fallback: default actions
        return List.of(
                new DXAction("submit", "Submit", "PRIMARY", "SubmitAction"),
                new DXAction("cancel", "Cancel", "SECONDARY", "CancelAction")
        );
    }

    @Nullable
    private List<DXAction> resolveActionsFromSection(String viewName) {
        var sections = uiEngine.listSections().stream()
                .filter(s -> viewName.equals(s.getName()))
                .toList();
        if (sections.isEmpty() || sections.getFirst().getActionsJson() == null) return null;

        try {
            var actionsList = objectMapper.readValue(sections.getFirst().getActionsJson(), LIST_MAP_TYPE);
            return actionsList.stream()
                    .map(m -> new DXAction(
                            String.valueOf(m.getOrDefault("name", "action")),
                            String.valueOf(m.getOrDefault("label", m.getOrDefault("name", "Action"))),
                            String.valueOf(m.getOrDefault("type", "PRIMARY")),
                            String.valueOf(m.getOrDefault("flowActionRef", ""))
                    ))
                    .toList();
        } catch (Exception e) {
            log.warn("Failed to parse actions for {}: {}", viewName, e.getMessage());
            return null;
        }
    }

    private Map<String, Object> loadCaseData(@Nullable String caseId) {
        if (caseId == null || caseId.isBlank()) return Map.of();
        return caseDataProvider
                .flatMap(p -> p.getCaseData(caseId))
                .orElse(Map.of());
    }
}
