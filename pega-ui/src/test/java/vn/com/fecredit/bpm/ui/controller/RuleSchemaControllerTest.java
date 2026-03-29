package vn.com.fecredit.bpm.ui.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import vn.com.fecredit.bpm.ui.service.RuleSchemaRegistry;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;
import java.util.Set;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(RuleSchemaController.class)
class RuleSchemaControllerTest {

    @SpringBootApplication
    static class TestConfig {}

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private RuleSchemaRegistry registry;

    private final ObjectMapper mapper = new ObjectMapper();

    @Test
    void getSchema_returnsSchemaWhenFound() throws Exception {
        JsonNode schema = mapper.createObjectNode()
                .put("ruleType", "Rule-Obj-Flow")
                .put("displayName", "Flow Designer");
        when(registry.getSchema("Rule-Obj-Flow")).thenReturn(Optional.of(schema));

        mockMvc.perform(get("/api/v1/ui/schemas/Rule-Obj-Flow"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.ruleType").value("Rule-Obj-Flow"))
                .andExpect(jsonPath("$.displayName").value("Flow Designer"));
    }

    @Test
    void getSchema_returns404WhenNotFound() throws Exception {
        when(registry.getSchema("Rule-Unknown")).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/v1/ui/schemas/Rule-Unknown"))
                .andExpect(status().isNotFound());
    }

    @Test
    void listSchemas_returnsRegisteredTypes() throws Exception {
        when(registry.getRegisteredTypes())
                .thenReturn(Set.of("Rule-Obj-Flow", "Rule-Obj-When"));

        mockMvc.perform(get("/api/v1/ui/schemas"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.count").value(2))
                .andExpect(jsonPath("$.ruleTypes").isArray());
    }
}
