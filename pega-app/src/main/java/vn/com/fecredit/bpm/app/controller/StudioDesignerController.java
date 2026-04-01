package vn.com.fecredit.bpm.app.controller;

import vn.com.fecredit.bpm.workflow.domain.workflow.FlowDefinition;
import vn.com.fecredit.bpm.decision.domain.rules.DecisionTableDefinition;
import vn.com.fecredit.bpm.decision.domain.rules.DecisionTreeDefinition;
import vn.com.fecredit.bpm.workflow.repository.FlowDefinitionRepository;
import vn.com.fecredit.bpm.decision.repository.DecisionTableRepository;
import vn.com.fecredit.bpm.decision.repository.DecisionTreeRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/studio")
@RequiredArgsConstructor
public class StudioDesignerController {

    private final FlowDefinitionRepository flowRepository;
    private final DecisionTableRepository tableRepository;
    private final DecisionTreeRepository treeRepository;

    private final ObjectMapper objectMapper;

    @GetMapping("/flows")
    public ResponseEntity<List<FlowDefinition>> getFlows() {
        return ResponseEntity.ok(flowRepository.findAll());
    }

    @PostMapping("/flows")
    public ResponseEntity<?> saveFlow(@RequestBody Map<String, Object> body) {
        try {
            String shapesJson = toJsonString(body.get("shapes"));
            String connectorsJson = toJsonString(body.get("connectors"));

            // Validate: must have at least 1 START shape
            boolean hasStart = shapesJson.contains("\"START\"") || shapesJson.contains("\"type\":\"START\"");
            if (!hasStart) {
                return ResponseEntity.badRequest().body(Map.of(
                        "error", "VALIDATION_ERROR",
                        "message", "Flow must have exactly 1 StartShape"));
            }

            // Validate: isolated shapes (shapes not connected)
            if (connectorsJson != null && shapesJson != null) {
                List<?> shapes = body.get("shapes") instanceof List<?> s ? s : List.of();
                List<?> connectors = body.get("connectors") instanceof List<?> c ? c : List.of();
                if (shapes.size() > 2 && connectors.size() < shapes.size() - 1) {
                    // Check for orphan shapes
                    var connectedIds = new java.util.HashSet<String>();
                    for (var conn : connectors) {
                        if (conn instanceof Map<?, ?> m) {
                            connectedIds.add(String.valueOf(m.get("from")));
                            connectedIds.add(String.valueOf(m.get("to")));
                        }
                    }
                    for (var shape : shapes) {
                        if (shape instanceof Map<?, ?> m) {
                            String id = String.valueOf(m.get("id"));
                            if (!connectedIds.contains(id)) {
                                return ResponseEntity.badRequest().body(Map.of(
                                        "error", "VALIDATION_ERROR",
                                        "message", "Shape '" + id + "' is isolated (no connectors)"));
                            }
                        }
                    }
                }
            }

            var flow = FlowDefinition.builder()
                    .name((String) body.getOrDefault("name", "Unnamed"))
                    .appliesTo((String) body.getOrDefault("appliesTo", ""))
                    .rulesetName((String) body.getOrDefault("rulesetName", "Default"))
                    .rulesetVersion((String) body.getOrDefault("rulesetVersion", "01.01"))
                    .shapesJson(shapesJson)
                    .connectorsJson(connectorsJson)
                    .createdBy("system")
                    .build();
            return ResponseEntity.status(HttpStatus.CREATED).body(flowRepository.save(flow));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "VALIDATION_ERROR", "message", e.getMessage()));
        }
    }

    private String toJsonString(Object obj) {
        if (obj == null) return "[]";
        if (obj instanceof String s) return s;
        try { return objectMapper.writeValueAsString(obj); } catch (Exception e) { return "[]"; }
    }

    @GetMapping("/decision-tables")
    public ResponseEntity<List<DecisionTableDefinition>> getTables() {
        return ResponseEntity.ok(tableRepository.findAll());
    }

    @PostMapping("/decision-tables")
    public ResponseEntity<DecisionTableDefinition> saveTable(@RequestBody DecisionTableDefinition table) {
        return ResponseEntity.ok(tableRepository.save(table));
    }

    @GetMapping("/decision-trees")
    public ResponseEntity<List<DecisionTreeDefinition>> getTrees() {
        return ResponseEntity.ok(treeRepository.findAll());
    }

    @PostMapping("/decision-trees")
    public ResponseEntity<DecisionTreeDefinition> saveTree(@RequestBody DecisionTreeDefinition tree) {
        return ResponseEntity.ok(treeRepository.save(tree));
    }
}
