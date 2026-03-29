package vn.com.fecredit.bpm.workflow.service;

import vn.com.fecredit.bpm.workflow.domain.workflow.FlowDefinition;
import vn.com.fecredit.bpm.workflow.repository.FlowDefinitionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class FlowDefinitionService {
    private static final Logger log = LoggerFactory.getLogger(FlowDefinitionService.class);
    private final FlowDefinitionRepository repository;

    public FlowDefinitionService(FlowDefinitionRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public FlowDefinition saveFlowDefinition(FlowDefinition flowDef) {
        log.info("Saving flow definition: {}", flowDef.getName());
        return repository.save(flowDef);
    }

    public List<FlowDefinition> getAllFlowDefinitions() {
        return repository.findAll();
    }

    public FlowDefinition getFlowDefinition(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flow definition not found: " + id));
    }

    public FlowDefinition getFlowByName(String name) {
        return repository.findByName(name)
                .orElseThrow(() -> new RuntimeException("Flow not found: " + name));
    }
}
