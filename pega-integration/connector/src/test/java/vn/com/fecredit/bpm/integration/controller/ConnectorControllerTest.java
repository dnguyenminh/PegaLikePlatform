package vn.com.fecredit.bpm.integration.controller;

import vn.com.fecredit.bpm.integration.service.ConnectionTestResult;
import vn.com.fecredit.bpm.integration.service.ConnectorResponse;
import vn.com.fecredit.bpm.integration.service.ConnectorService;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.mockito.ArgumentMatchers.anyMap;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ConnectorController.class)
class ConnectorControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ConnectorService connectorService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void executeConnector_shouldReturnConnectorResponse() throws Exception {
        ObjectNode responseData = objectMapper.createObjectNode();
        responseData.put("result", "ok");

        ConnectorResponse response = new ConnectorResponse(
                200, responseData, Map.of("Content-Type", "application/json"), 150L);

        when(connectorService.execute(eq("MyRestConn"), eq("Work-Loan"), anyMap()))
                .thenReturn(response);

        String body = objectMapper.writeValueAsString(Map.of(
                "className", "Work-Loan",
                "requestData", Map.of("key", "value")));

        mockMvc.perform(post("/api/v1/connectors/MyRestConn/execute")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.statusCode").value(200))
                .andExpect(jsonPath("$.responseData.result").value("ok"))
                .andExpect(jsonPath("$.executionTimeMs").value(150))
                .andExpect(jsonPath("$.headers.Content-Type").value("application/json"));
    }

    @Test
    void testConnector_shouldReturnTestResult() throws Exception {
        ConnectionTestResult result = new ConnectionTestResult(true, "Connection successful", 42L);

        when(connectorService.testConnection("MyRestConn")).thenReturn(result);

        mockMvc.perform(post("/api/v1/connectors/MyRestConn/test")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Connection successful"))
                .andExpect(jsonPath("$.latencyMs").value(42));
    }

    @Test
    void testConnector_failedConnection_shouldReturnFailureResult() throws Exception {
        ConnectionTestResult result = new ConnectionTestResult(false, "Connection refused", 5000L);

        when(connectorService.testConnection("BadConn")).thenReturn(result);

        mockMvc.perform(post("/api/v1/connectors/BadConn/test")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Connection refused"));
    }

    @Test
    void executeConnector_notFound_shouldReturnErrorResponse() throws Exception {
        ObjectNode errorData = objectMapper.createObjectNode();
        errorData.put("error", "Connector rule not found: UnknownConn");

        ConnectorResponse response = new ConnectorResponse(
                404, errorData, Map.of(), 5L);

        when(connectorService.execute(eq("UnknownConn"), eq("Work-Loan"), anyMap()))
                .thenReturn(response);

        String body = objectMapper.writeValueAsString(Map.of(
                "className", "Work-Loan",
                "requestData", Map.of()));

        mockMvc.perform(post("/api/v1/connectors/UnknownConn/execute")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.statusCode").value(404))
                .andExpect(jsonPath("$.responseData.error").value("Connector rule not found: UnknownConn"));
    }
}
