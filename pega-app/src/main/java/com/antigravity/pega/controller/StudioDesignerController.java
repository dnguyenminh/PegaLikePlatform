package com.antigravity.pega.controller;

import com.antigravity.pega.domain.workflow.FlowDefinition;
import com.antigravity.pega.domain.rules.DecisionTableDefinition;
import com.antigravity.pega.domain.rules.DecisionTreeDefinition;
import com.antigravity.pega.repository.FlowDefinitionRepository;
import com.antigravity.pega.repository.DecisionTableRepository;
import com.antigravity.pega.repository.DecisionTreeRepository;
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
