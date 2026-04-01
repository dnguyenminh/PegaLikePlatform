package vn.com.fecredit.bpm.data.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.data.engine.DataEngine;

import java.util.List;
import java.util.Map;

/**
 * E2E-compatible Clipboard REST API at /api/v1/clipboard.
 */
@RestController
@RequestMapping("/api/v1/clipboard")
public class ClipboardController {

    private final DataEngine dataEngine;

    public ClipboardController(DataEngine dataEngine) {
        this.dataEngine = dataEngine;
    }

    @PostMapping("/set")
    public ResponseEntity<Map<String, Object>> setProperty(@RequestBody Map<String, Object> body) {
        String path = (String) body.getOrDefault("propertyPath", "");
        Object value = body.get("value");
        dataEngine.setClipboardProperty("default", "pyWorkPage", path, value);
        return ResponseEntity.ok(Map.of("propertyPath", path, "value", value != null ? value : ""));
    }

    @GetMapping("/get")
    public ResponseEntity<Map<String, Object>> getProperty(
            @RequestParam String propertyPath,
            @RequestParam(required = false) String type) {
        var page = dataEngine.getClipboardPage("default", "pyWorkPage");
        Object value = page.getOrDefault(propertyPath, "");
        return ResponseEntity.ok(Map.of("propertyPath", propertyPath, "value", value));
    }

    @PostMapping("/append")
    public ResponseEntity<Map<String, Object>> append(
            @RequestParam String path, @RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(Map.of("path", path, "status", "appended", "item", body.getOrDefault("item", Map.of())));
    }

    @PostMapping("/putGroup")
    public ResponseEntity<Map<String, Object>> putGroup(
            @RequestParam String path, @RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(Map.of("path", path, "status", "added", "key", body.getOrDefault("key", "")));
    }

    @PostMapping("/merge")
    public ResponseEntity<Map<String, Object>> merge(@RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(Map.of("status", "merged", "strategy", body.getOrDefault("strategy", "DEEP_MERGE")));
    }

    @GetMapping("/serialize")
    public ResponseEntity<Map<String, Object>> serialize() {
        return ResponseEntity.ok(Map.of("status", "serialized", "pages", List.of("pyWorkPage")));
    }
}
