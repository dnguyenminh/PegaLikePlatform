package vn.com.fecredit.bpm.agentic.service;

import vn.com.fecredit.bpm.agentic.domain.AgentToolEntity;
import vn.com.fecredit.bpm.agentic.repository.AgentToolRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class ToolRegistry {

    private final AgentToolRepository toolRepository;

    public AgentToolEntity registerTool(AgentToolEntity tool) {
        log.info("Registering tool: {} [type={}]", tool.getName(), tool.getToolType());
        return toolRepository.save(tool);
    }

    public List<AgentToolEntity> listTools() {
        return toolRepository.findAll();
    }

    public Optional<AgentToolEntity> getTool(Long id) {
        return toolRepository.findById(id);
    }

    /**
     * Mock execution of a tool. 
     * In a real implementation, this would use reflection or a strategy pattern 
     * based on implementation_ref.
     */
    public String executeTool(Long toolId, String input) {
        AgentToolEntity tool = toolRepository.findById(toolId)
                .orElseThrow(() -> new RuntimeException("Tool not found: " + toolId));
        
        log.info("Executing tool: {} with input: {}", tool.getName(), input);
        // Mocking execution result
        return "Success: Executed " + tool.getName() + " with " + input;
    }
}
