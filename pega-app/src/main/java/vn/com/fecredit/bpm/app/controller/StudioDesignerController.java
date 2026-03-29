package vn.com.fecredit.bpm.app.controller;

import vn.com.fecredit.bpm.workflow.domain.workflow.FlowDefinition;
import vn.com.fecredit.bpm.decision.domain.rules.DecisionTableDefinition;
import vn.com.fecredit.bpm.decision.domain.rules.DecisionTreeDefinition;
import vn.com.fecredit.bpm.workflow.repository.FlowDefinitionRepository;
import vn.com.fecredit.bpm.decision.repository.DecisionTableRepository;
import vn.com.fecredit.bpm.decision.repository.DecisionTreeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/studio")
@RequiredArgsConstructor
public class StudioDesignerController {

    private final FlowDefinitionRepository flowRepository;
    private final DecisionTableRepository tableRepository;
    private final DecisionTreeRepository treeRepository;

    @GetMapping("/flows")
    public ResponseEntity<List<FlowDefinition>> getFlows() {
        return ResponseEntity.ok(flowRepository.findAll());
    }

    @PostMapping("/flows")
    public ResponseEntity<FlowDefinition> saveFlow(@RequestBody FlowDefinition flow) {
        return ResponseEntity.ok(flowRepository.save(flow));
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
