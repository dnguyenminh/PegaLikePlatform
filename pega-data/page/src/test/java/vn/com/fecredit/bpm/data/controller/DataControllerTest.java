package vn.com.fecredit.bpm.data.controller;

import vn.com.fecredit.bpm.data.domain.data.DataPageDefinition;
import vn.com.fecredit.bpm.data.engine.DataEngine;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Map;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.ContextConfiguration;

@WebMvcTest(DataController.class)
@ContextConfiguration(classes = DataControllerTest.TestConfig.class)
class DataControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private DataEngine dataEngine;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void shouldListDataPages() throws Exception {
        DataPageDefinition dp = new DataPageDefinition();
        dp.setName("D_Test");
        
        when(dataEngine.listDataPages()).thenReturn(List.of(dp));

        mockMvc.perform(get("/api/v1/data/pages"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("D_Test"));
    }

    @Test
    void shouldLoadDataPage() throws Exception {
        when(dataEngine.loadDataPage(any(), any())).thenReturn(Map.of("key", "value"));

        mockMvc.perform(post("/api/v1/data/pages/D_Test/load")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.key").value("value"));
    }

    @org.springframework.boot.test.context.TestConfiguration
    static class TestConfig {
    }

}
