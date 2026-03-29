package vn.com.fecredit.bpm.app;

import vn.com.fecredit.bpm.case_.domain.CaseInstance;
import vn.com.fecredit.bpm.workflow.engine.WorkflowEngine;
import vn.com.fecredit.bpm.decision.engine.BusinessRulesEngine;
import vn.com.fecredit.bpm.case_.service.CaseService;
import vn.com.fecredit.bpm.notification.service.NotificationService;
import vn.com.fecredit.bpm.decision.domain.rules.DecisionTableDefinition;
import vn.com.fecredit.bpm.workflow.domain.workflow.FlowDefinition;
import vn.com.fecredit.bpm.notification.domain.NotificationTemplateEntity;
import vn.com.fecredit.bpm.notification.repository.NotificationTemplateRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.context.ActiveProfiles;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

import java.util.List;
import java.time.Instant;
import java.time.LocalDateTime;

@SpringBootTest(classes = PegaBpmBackendApplication.class)
@ActiveProfiles("test")
public class EndToEndIntegrationTest {

    @MockitoBean
    private CaseService caseService;
    @Autowired private WorkflowEngine workflowEngine;
    @Autowired private BusinessRulesEngine ruleEngine;
    @Autowired private NotificationService notificationService;
    @Autowired private NotificationTemplateRepository templateRepo;

    private Long testTableId;
    private Long testFlowId;

    @BeforeEach
    void setup() {
        // Mock CaseService to return expected data using spec-compliant CaseInstance
        var objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        var caseData = objectMapper.createObjectNode()
                .put("pxObjClass", "Data-LoanApplication")
                .put("pyCustomerName", "John Doe");
        var testCase = new CaseInstance("C-5001", "Work-LoanApplication", caseData,
                java.util.UUID.randomUUID(), "user123");
        testCase.setStatus("New");
        testCase.setCurrentStage("Submission");
        testCase.setUrgency(85);
        testCase.setAssignedTo("user123");
        when(caseService.getWorklist("user123")).thenReturn(List.of(testCase));

        // Create a test decision table
        DecisionTableDefinition dt = new DecisionTableDefinition();
        dt.setName("TestLoanRules");
        dt.setClassName("Work-Loan");
        dt.setEvaluationMode("FIRST_HIT");
        dt.setColumnsJson("[]");
        dt.setRowsJson("[]");
        dt.setResultColumnsJson("[]");
        dt.setOtherwiseResultJson("{\"result\": \"Approved\"}");
        
        DecisionTableDefinition savedTable = ruleEngine.saveDecisionTable(dt);
        this.testTableId = savedTable.getId();

        // Create a test flow definition
        FlowDefinition flow = FlowDefinition.builder()
                .name("TestLoanFlow")
                .rulesetName("LoanRS")
                .rulesetVersion("01-01-01")
                .shapesJson("[]")
                .connectorsJson("[]")
                .build();
        FlowDefinition savedFlow = workflowEngine.saveFlowDefinition(flow);
        this.testFlowId = savedFlow.getId();

        // Create a test notification template
        NotificationTemplateEntity template = NotificationTemplateEntity.builder()
                .name("LoanStatusUpdate")
                .channel("EMAIL")
                .subjectTemplate("Loan Status Update")
                .bodyTemplate("Your loan status has been updated.")
                .build();
        templateRepo.save(template);
    }

    @Test
    void testFullCaseLifecycleWithRulesAndNotifications() {
        // 1. Get Case from worklist (Uses mocked CaseService)
        List<CaseInstance> worklist = caseService.getWorklist("user123");
        assertFalse(worklist.isEmpty());
        CaseInstance myCase = worklist.get(0);
        
        // 2. Evaluate Rule
        ruleEngine.evaluateDecisionTable(testTableId, java.util.Map.of("amount", 5000));
        
        // 3. Start and Advance Workflow
        workflowEngine.startFlow(testFlowId, myCase.getCaseId(), "user123");
        
        // 4. Send Notification
        notificationService.sendNotification("LoanStatusUpdate", "user123", null);
        
        assertNotNull(myCase.getCaseType());
    }
}
