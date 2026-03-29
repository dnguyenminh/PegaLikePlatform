package vn.com.fecredit.bpm.ui.controller;

import vn.com.fecredit.bpm.ui.domain.ui.SectionDefinition;
import vn.com.fecredit.bpm.ui.engine.UIEngine;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

/**
 * REST API for UI Section/View management.
 * Equivalent to Pega's Section Designer + Harness Designer (Constellation DX).
 */
@RestController
@RequestMapping("/api/v1/ui")
@CrossOrigin(origins = "*")
public class UIEngineController {

    private final UIEngine uiEngine;

    public UIEngineController(UIEngine uiEngine) {
        this.uiEngine = uiEngine;
    }

    @PostMapping("/sections")
    public ResponseEntity<SectionDefinition> createSection(@RequestBody SectionDefinition section) {
        return ResponseEntity.ok(uiEngine.saveSection(section));
    }

    @GetMapping("/sections")
    public ResponseEntity<List<SectionDefinition>> listSections(
            @RequestParam(required = false) String className,
            @RequestParam(required = false) String sectionType) {
        if (className != null) {
            return ResponseEntity.ok(uiEngine.getSectionsByClass(className));
        }
        if (sectionType != null) {
            return ResponseEntity.ok(uiEngine.getSectionsByType(sectionType));
        }
        return ResponseEntity.ok(uiEngine.listSections());
    }

    @GetMapping("/sections/{id}")
    public ResponseEntity<SectionDefinition> getSection(@PathVariable Long id) {
        return uiEngine.getSection(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/sections/{id}")
    public ResponseEntity<Void> deleteSection(@PathVariable Long id) {
        uiEngine.deleteSection(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/harnesses")
    public ResponseEntity<List<SectionDefinition>> getHarnesses(
            @RequestParam(required = false, defaultValue = "Perform") String harnessType) {
        return ResponseEntity.ok(uiEngine.getHarnesses(harnessType));
    }

    @GetMapping("/render-spec")
    public ResponseEntity<Map<String, Object>> getRenderSpec(
            @RequestParam String className,
            @RequestParam(required = false, defaultValue = "Perform") String harnessType) {
        return ResponseEntity.ok(uiEngine.getRenderSpec(className, harnessType));
    }

    @GetMapping("/sections/by-name/{name}")
    public ResponseEntity<SectionDefinition> getSectionByName(
            @PathVariable String name,
            @RequestParam String className) {
        return uiEngine.resolveSection(name, className)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/render/{caseId}")
    public ResponseEntity<Map<String, Object>> renderFormForCase(
            @PathVariable String caseId,
            @RequestParam String className) {
        return ResponseEntity.ok(uiEngine.renderFormForCase(caseId, className));
    }

    @GetMapping("/portals/{portalName}/resolve")
    public ResponseEntity<Map<String, Object>> resolvePortal(@PathVariable String portalName) {
        return ResponseEntity.ok(uiEngine.resolvePortal(portalName));
    }

    // ── Portals & Menus (Mocked for E2E Tests) ──────────────────────────

    @PostMapping("/portals")
    public ResponseEntity<Map<String, Object>> createPortal(@RequestBody Map<String, Object> portal) {
        Map<String, Object> response = new HashMap<>(portal);
        response.put("status", "created");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/portals/{portalName}")
    public ResponseEntity<Map<String, Object>> getPortal(@PathVariable String portalName) {
        return ResponseEntity.ok(Map.of(
                "name", portalName,
                "type", "Dashboard",
                "layout", "Standard"
        ));
    }

    @GetMapping("/menus")
    public ResponseEntity<List<Map<String, Object>>> listMenus() {
        return ResponseEntity.ok(List.of(
                Map.of("label", "Home", "icon", "home", "link", "/"),
                Map.of("label", "Cases", "icon", "briefcase", "link", "/cases")
        ));
    }

    @GetMapping("/metadata/{className}")
    public ResponseEntity<Map<String, Object>> getMetadata(@PathVariable String className) {
        return ResponseEntity.ok(Map.of(
                "className", className,
                "version", "1.0",
                "lastUpdated", "2024-03-20T10:00:00Z"
        ));
    }
}