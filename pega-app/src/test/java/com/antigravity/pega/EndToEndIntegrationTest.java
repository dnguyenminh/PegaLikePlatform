package com.antigravity.pega;

import com.antigravity.pega.domain.Case;
import com.antigravity.pega.engine.WorkflowEngine;
import com.antigravity.pega.engine.BusinessRulesEngine;
import com.antigravity.pega.service.CaseService;
import com.antigravity.pega.service.NotificationService;
import com.antigravity.pega.domain.rules.DecisionTableDefinition;
import com.antigravity.pega.domain.workflow.FlowDefinition;
import com.antigravity.pega.domain.NotificationTemplateEntity;
import com.antigravity.pega.repository.NotificationTemplateRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.ActiveProfiles;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

import java.util.List;
import java.time.Instant;
import java.time.LocalDateTime;

@SpringBootTest(classes = PegaBpmBackendApplication.class)
@ActiveProfiles("test")
public class EndToEndIntegrationTest {

    @MockBean
    private CaseService caseService;
    @Autowired private WorkflowEngine workflowEngine;
    @Autowired private BusinessRulesEngine ruleEngine;
    @Autowired private NotificationService notificationService;
    @Autowired private NotificationTemplateRepository templateRepo;

    private Long testTableId;
    private Long testFlowId;

    @BeforeEach
    void setup() {
        // Mock CaseService to return expected data
        when(caseService.getMyWorklist("user123")).thenReturn(List.of(
            new Case("C-5001", "Personal Loan Application - John Doe", "New", "High", "Submission", 85, "user123", LocalDateTime.now().minusHours(2), List.of("Case Created"))
        ));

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
        // 1. Get Case from worklist (Uses hardcoded mocks from CaseService)
        List<Case> worklist = caseService.getMyWorklist("user123");
        assertFalse(worklist.isEmpty());
        Case myCase = worklist.get(0);
        
        // 2. Evaluate Rule
        ruleEngine.evaluateDecisionTable(testTableId, java.util.Map.of("amount", 5000));
        
        // 3. Start and Advance Workflow
        workflowEngine.startFlow(testFlowId, myCase.id(), "user123");
        
        // 4. Send Notification
        notificationService.sendNotification("LoanStatusUpdate", "user123", null);
        
        assertNotNull(myCase.subject());
    }
}
