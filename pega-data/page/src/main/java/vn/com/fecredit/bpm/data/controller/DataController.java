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
}