package vn.com.fecredit.bpm.data.controller;

import vn.com.fecredit.bpm.core.domain.ClassRule;
import vn.com.fecredit.bpm.data.domain.PropertyRule;
import vn.com.fecredit.bpm.data.service.DataModelService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Map;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import org.springframework.boot.test.mock.mockito.MockBean;

@WebMvcTest(DataModelController.class)
@ContextConfiguration(classes = DataModelControllerTest.TestConfig.class)
class DataModelControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private DataModelService dataModelService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void shouldListClasses() throws Exception {
        ClassRule c1 = new ClassRule();
        c1.setName("Data-C1");
        
        when(dataModelService.getAllClasses()).thenReturn(List.of(c1));

        mockMvc.perform(get("/api/datamodel/classes"))
                .andExpect(jsonPath("$[0].name").value("Data-C1"));
    }

    @Test
    void shouldCreateClass() throws Exception {
        ClassRule c1 = new ClassRule();
        c1.setName("Data-New");
        
        when(dataModelService.saveClass(any())).thenReturn(c1);

        mockMvc.perform(post("/api/datamodel/classes")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(c1)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Data-New"));
    }

    @Test
    void shouldDeleteClass() throws Exception {
        mockMvc.perform(delete("/api/datamodel/classes/Data-Old"))
                .andExpect(status().isNoContent());
    }

    @Test
    void shouldExportClass() throws Exception {
        when(dataModelService.exportClass("Data-Test")).thenReturn(Map.of("class", Map.of("name", "Data-Test")));

        mockMvc.perform(get("/api/datamodel/classes/Data-Test/export"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.class.name").value("Data-Test"));
    }

    @Test
    void shouldCreateProperty() throws Exception {
        PropertyRule p1 = new PropertyRule();
        p1.setName("pyID");
        
        when(dataModelService.saveProperty(any())).thenReturn(p1);

        mockMvc.perform(post("/api/datamodel/properties")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(p1)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("pyID"));
    }

    @Test
    void shouldHandleNonExistentClassExport() throws Exception {
        when(dataModelService.exportClass("MissingClass")).thenReturn(Map.of("error", "Class not found"));

        mockMvc.perform(get("/api/datamodel/classes/MissingClass/export"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.error").value("Class not found"));
    }

    @org.springframework.boot.test.context.TestConfiguration
    static class TestConfig {
    }
}
