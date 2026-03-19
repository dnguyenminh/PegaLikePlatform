package com.antigravity.pega.service;

import com.antigravity.pega.domain.AIAgentEntity;
import com.antigravity.pega.domain.AgentExecutionEntity;
import com.antigravity.pega.repository.AIAgentRepository;
import com.antigravity.pega.repository.AgentExecutionRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class AgenticFabricTest {

    @Mock private AIAgentRepository agentRepository;
    @Mock private AgentExecutionRepository executionRepository;
    @Mock private ToolRegistry toolRegistry;
    @Mock private AgentTracer agentTracer;

    @InjectMocks
    private AgenticFabric agenticFabric;

    @Test
    void testExecuteAgent_BasicReasoning() {
        AIAgentEntity agent = new AIAgentEntity();
        agent.setName("TestAgent");
        agent.setConfidenceThreshold(0.9);
        agent.setRequireHumanApproval(false);

        when(agentRepository.findById(1L)).thenReturn(Optional.of(agent));
        when(executionRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));

        AgentExecutionEntity execution = agenticFabric.executeAgent(1L, "C-101", Map.of("task", "test"));
        assertNotNull(execution);
        assertNotNull(execution.getStatus());
    }
}
