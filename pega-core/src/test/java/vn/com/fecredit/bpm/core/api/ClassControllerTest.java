package vn.com.fecredit.bpm.core.api;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ProblemDetail;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import vn.com.fecredit.bpm.core.domain.ClassDefinition;
import vn.com.fecredit.bpm.core.domain.ClassType;
import vn.com.fecredit.bpm.core.exception.RuleNotFoundException;
import vn.com.fecredit.bpm.core.exception.RuleValidationException;
import vn.com.fecredit.bpm.core.service.ClassHierarchyService;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ClassController.class)
@Import(ClassControllerTest.TestExceptionHandler.class)
class ClassControllerTest {

    @RestControllerAdvice
    static class TestExceptionHandler {
        @ExceptionHandler(RuleValidationException.class)
        ProblemDetail handleValidation(RuleValidationException ex) {
            return ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, ex.getMessage());
        }

        @ExceptionHandler(RuleNotFoundException.class)
        ProblemDetail handleNotFound(RuleNotFoundException ex) {
            return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        }
    }

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ClassHierarchyService classHierarchyService;

    @Test
    @DisplayName("GET /api/v1/classes should return all classes")
    void getAllClasses() throws Exception {
        var classes = List.of(
                new ClassDefinition("Work-", ClassType.ABSTRACT, "@baseclass", null, List.of(), "Work base"),
                new ClassDefinition("Data-", ClassType.ABSTRACT, "@baseclass", null, List.of(), "Data base"));
        when(classHierarchyService.getAllClasses()).thenReturn(classes);

        mockMvc.perform(get("/api/v1/classes"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].className").value("Work-"))
                .andExpect(jsonPath("$[1].className").value("Data-"));
    }

    @Test
    @DisplayName("POST /api/v1/classes should create class and return 201")
    void createClass() throws Exception {
        var definition = new ClassDefinition(
                "Work-Loan", ClassType.CASE, "@baseclass", null, List.of(), "Loan case");
        when(classHierarchyService.createClass(any(ClassDefinition.class))).thenReturn(definition);

        mockMvc.perform(post("/api/v1/classes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                    "className": "Work-Loan",
                                    "classType": "CASE",
                                    "inheritsFrom": "@baseclass",
                                    "keys": [],
                                    "description": "Loan case"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.className").value("Work-Loan"))
                .andExpect(jsonPath("$.classType").value("CASE"));
    }

    @Test
    @DisplayName("POST /api/v1/classes should return 400 on validation error")
    void createClassValidationError() throws Exception {
        when(classHierarchyService.createClass(any(ClassDefinition.class)))
                .thenThrow(new RuleValidationException(List.of("className must not be blank")));

        mockMvc.perform(post("/api/v1/classes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                    "className": "",
                                    "classType": "ABSTRACT",
                                    "inheritsFrom": "@baseclass"
                                }
                                """))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("GET /api/v1/classes/{className} should return class by name")
    void getClassByName() throws Exception {
        var definition = new ClassDefinition(
                "Work-Loan", ClassType.CASE, "@baseclass", null, List.of("caseId"), "Loan case");
        when(classHierarchyService.getClass("Work-Loan")).thenReturn(definition);

        mockMvc.perform(get("/api/v1/classes/Work-Loan"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.className").value("Work-Loan"))
                .andExpect(jsonPath("$.classType").value("CASE"))
                .andExpect(jsonPath("$.inheritsFrom").value("@baseclass"));
    }

    @Test
    @DisplayName("GET /api/v1/classes/{className} should return 404 when not found")
    void getClassNotFound() throws Exception {
        when(classHierarchyService.getClass("NonExistent"))
                .thenThrow(new RuleNotFoundException("Class not found: NonExistent"));

        mockMvc.perform(get("/api/v1/classes/NonExistent"))
                .andExpect(status().isNotFound());
    }
}
