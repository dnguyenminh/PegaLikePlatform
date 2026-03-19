package com.antigravity.pega.controller;

import com.antigravity.pega.domain.integration.ConnectorDefinition;
import com.antigravity.pega.engine.IntegrationEngine;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(IntegrationController.class)
class IntegrationControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private IntegrationEngine integrationEngine;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void shouldListConnectors() throws Exception {
        ConnectorDefinition c = new ConnectorDefinition();
        c.setName("TestConn");
        
        when(integrationEngine.listConnectors()).thenReturn(List.of(c));

        mockMvc.perform(get("/api/v1/integration/connectors"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("TestConn"));
    }

    @Test
    void shouldCreateConnector() throws Exception {
        ConnectorDefinition c = new ConnectorDefinition();
        c.setName("NewConn");
        c.setConnectorType("REST");

        when(integrationEngine.saveConnector(any())).thenReturn(c);

        mockMvc.perform(post("/api/v1/integration/connectors")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(c)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("NewConn"));
    }
}
