package vn.com.fecredit.bpm.agentic.service;

import vn.com.fecredit.bpm.agentic.domain.AIAgentEntity;
import vn.com.fecredit.bpm.agentic.domain.AgentExecutionEntity;
import vn.com.fecredit.bpm.agentic.repository.AIAgentRepository;
import vn.com.fecredit.bpm.agentic.repository.AgentExecutionRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class AgenticFabricTest {

    @Mock private AIAgentRepository agentRepository;
    @Mock private AgentExecutionRepository executionRepository;
    @Mock private ToolRegistry toolRegistry;
    @Mock private AgentTracer agentTracer;
    @Mock private GenConnectService genConnectService;
    @Mock private ObjectMapper objectMapper;

    @InjectMocks
    private AgenticFabric agenticFabric;

    @Test
    void testExecuteAgent_BasicReasoning() throws Exception {
        AIAgentEntity agent = new AIAgentEntity();
        agent.setName("TestAgent");
        agent.setConfidenceThreshold(0.9);
        agent.setRequireHumanApproval(false);

        when(agentRepository.findById(1L)).thenReturn(Optional.of(agent));
        when(executionRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));
        when(genConnectService.generateCompletion(any(), any(), any(), any())).thenReturn("{}");
        when(objectMapper.readValue(anyString(), eq(Map.class))).thenReturn(Map.of(
                "reasoning", "Test reasoning",
                "action", "TEST_ACTION",
                "confidence", 0.95
        ));

        AgentExecutionEntity execution = agenticFabric.executeAgent(1L, "C-101", Map.of("task", "test"));
        assertNotNull(execution);
        assertNotNull(execution.getStatus());
    }
}
