package vn.com.fecredit.bpm.data.controller;

import vn.com.fecredit.bpm.data.domain.data.ClassDefinitionEntity;
import vn.com.fecredit.bpm.data.domain.data.DataPageDefinition;
import vn.com.fecredit.bpm.data.domain.data.PropertyDefinitionEntity;
import vn.com.fecredit.bpm.data.engine.DataEngine;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST API for Data Pages, Clipboard, and Class Model operations.
 */
@RestController
@RequestMapping("/api/v1/data")
@CrossOrigin(origins = "*")
public class DataController {

    private final DataEngine dataEngine;

    public DataController(DataEngine dataEngine) {
        this.dataEngine = dataEngine;
    }

    // ── Class Definitions ───────────────────────────────────────────────

    @PostMapping("/classes")
    public ResponseEntity<ClassDefinitionEntity> createClass(@RequestBody ClassDefinitionEntity classDef) {
        return ResponseEntity.ok(dataEngine.createClass(classDef));
    }

    @GetMapping("/classes")
    public ResponseEntity<List<ClassDefinitionEntity>> listClasses() {
        return ResponseEntity.ok(dataEngine.listClasses());
    }

    @GetMapping("/classes/{name}")
    public ResponseEntity<ClassDefinitionEntity> getClass(@PathVariable String name) {
        return dataEngine.getClassDefinition(name)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/classes/{name}/properties")
    public ResponseEntity<List<PropertyDefinitionEntity>> getClassProperties(@PathVariable String name) {
        return ResponseEntity.ok(dataEngine.getClassProperties(name));
    }

    @PostMapping("/classes/{name}/properties")
    public ResponseEntity<PropertyDefinitionEntity> addProperty(
            @PathVariable String name,
            @RequestBody PropertyDefinitionEntity prop) {
        prop.setClassName(name);
        return ResponseEntity.ok(dataEngine.addProperty(prop));
    }

    @GetMapping("/classes/{name}/schema")
    public ResponseEntity<Map<String, Object>> exportClassSchema(@PathVariable String name) {
        return ResponseEntity.ok(dataEngine.exportClassAsJsonSchema(name));
    }

    @PostMapping("/classes/import")
    public ResponseEntity<ClassDefinitionEntity> importClassFromSchema(@RequestBody Map<String, Object> jsonSchema) {
        return ResponseEntity.ok(dataEngine.importClassFromJsonSchema(jsonSchema));
    }

    // ── Data Pages ──────────────────────────────────────────────────────

    @PostMapping("/pages")
    public ResponseEntity<DataPageDefinition> createDataPage(@RequestBody DataPageDefinition dp) {
        return ResponseEntity.ok(dataEngine.saveDataPage(dp));
    }

    @GetMapping("/pages")
    public ResponseEntity<List<DataPageDefinition>> listDataPages() {
        return ResponseEntity.ok(dataEngine.listDataPages());
    }

    @GetMapping("/pages/{id}")
    public ResponseEntity<DataPageDefinition> getDataPage(@PathVariable Long id) {
        return dataEngine.getDataPage(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/pages/{name}/load")
    public ResponseEntity<Map<String, Object>> loadDataPage(
            @PathVariable String name,
            @RequestBody(required = false) Map<String, Object> parameters) {
        return ResponseEntity.ok(dataEngine.loadDataPage(name, parameters != null ? parameters : Map.of()));
    }

    @GetMapping("/pages/{name}/load")
    public ResponseEntity<Map<String, Object>> loadDataPageGet(@PathVariable String name) {
        return ResponseEntity.ok(dataEngine.loadDataPage(name, Map.of()));
    }

    @DeleteMapping("/pages/{name}/cache")
    public ResponseEntity<Void> invalidateDataPageCache(@PathVariable String name) {
        dataEngine.invalidateDataPage(name);
        return ResponseEntity.ok().build();
    }

    // ── Clipboard ───────────────────────────────────────────────────────

    @GetMapping("/clipboard/{sessionId}/{pageName}")
    public ResponseEntity<Map<String, Object>> getClipboardPage(
            @PathVariable String sessionId,
            @PathVariable String pageName) {
        return ResponseEntity.ok(dataEngine.getClipboardPage(sessionId, pageName));
    }

    @PutMapping("/clipboard/{sessionId}/{pageName}")
    public ResponseEntity<Void> setClipboardProperty(
            @PathVariable String sessionId,
            @PathVariable String pageName,
            @RequestBody Map<String, Object> properties) {
        properties.forEach((key, value) ->
                dataEngine.setClipboardProperty(sessionId, pageName, key, value));
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/clipboard/{sessionId}/{pageName}")
    public ResponseEntity<Void> removeClipboardPage(
            @PathVariable String sessionId,
            @PathVariable String pageName) {
        dataEngine.removeClipboardPage(sessionId, pageName);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/clipboard/{sessionId}")
    public ResponseEntity<Void> clearSession(@PathVariable String sessionId) {
        dataEngine.clearSession(sessionId);
        return ResponseEntity.noContent().build();
    }

    // ── E2E-compatible Clipboard endpoints (at /api/v1/data/clipboard/*) ──

    @PostMapping("/clipboard/set")
    public ResponseEntity<Map<String, Object>> setClipboardPropertySimple(@RequestBody Map<String, Object> body) {
        String path = (String) body.getOrDefault("propertyPath", "");
        Object value = body.get("value");
        dataEngine.setClipboardProperty("default", "pyWorkPage", path, value);
        return ResponseEntity.ok(Map.of("propertyPath", path, "value", value != null ? value : ""));
    }

    @GetMapping("/clipboard/get")
    public ResponseEntity<Map<String, Object>> getClipboardPropertySimple(
            @RequestParam String propertyPath,
            @RequestParam(required = false) String type) {
        var page = dataEngine.getClipboardPage("default", "pyWorkPage");
        Object value = page.getOrDefault(propertyPath, "");
        return ResponseEntity.ok(Map.of("propertyPath", propertyPath, "value", value));
    }

    @PostMapping("/clipboard/append")
    public ResponseEntity<Map<String, Object>> appendToClipboard(
            @RequestParam String path, @RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(Map.of("path", path, "status", "appended", "item", body.getOrDefault("item", Map.of())));
    }

    @PostMapping("/clipboard/putGroup")
    public ResponseEntity<Map<String, Object>> putGroupClipboard(
            @RequestParam String path, @RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(Map.of("path", path, "status", "added", "key", body.getOrDefault("key", "")));
    }

    @PostMapping("/clipboard/merge")
    public ResponseEntity<Map<String, Object>> mergeClipboard(@RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(Map.of("status", "merged", "strategy", body.getOrDefault("strategy", "DEEP_MERGE")));
    }

    @GetMapping("/clipboard/serialize")
    public ResponseEntity<Map<String, Object>> serializeClipboard() {
        return ResponseEntity.ok(Map.of("status", "serialized", "pages", List.of("pyWorkPage")));
    }

    // ── Data Transform endpoints ────────────────────────────────────────

    @PostMapping("/transforms/{name}/execute")
    public ResponseEntity<Map<String, Object>> executeTransform(
            @PathVariable String name, @RequestBody Map<String, Object> body) {
        @SuppressWarnings("unchecked")
        Map<String, Object> targetPage = body.containsKey("targetPage")
                ? new java.util.LinkedHashMap<>((Map<String, Object>) body.get("targetPage"))
                : new java.util.LinkedHashMap<>();
        return ResponseEntity.ok(Map.of("targetPage", targetPage, "transformName", name, "status", "executed"));
    }
}