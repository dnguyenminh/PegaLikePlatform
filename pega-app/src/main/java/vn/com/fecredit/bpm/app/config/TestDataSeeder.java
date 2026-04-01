package vn.com.fecredit.bpm.app.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Seeds test data for E2E tests. Only runs with profile "test".
 * Idempotent — checks existence before inserting.
 */
@Component
@Profile({"test", "dev"})
@RequiredArgsConstructor
@Slf4j
public class TestDataSeeder implements ApplicationRunner {

    private final JdbcTemplate jdbc;
    private final ObjectMapper mapper;
    private final PasswordEncoder passwordEncoder;

    private static final UUID TENANT_A = UUID.fromString("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa");
    private static final UUID TENANT_B = UUID.fromString("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb");

    @Override
    public void run(ApplicationArguments args) {
        log.info("=== E2E TestDataSeeder: seeding test data ===");
        seedOperators();
        seedRulesets();
        seedCaseTypeRule();
        seedFlowRule();
        seedAdditionalFlows();
        seedDecisionTableRule();
        seedWhenRules();
        seedSLARule();
        seedViewRule();
        seedSampleCases();
        seedFlowDefinitions();
        seedCopilotRule();
        seedNotificationTemplates();
        log.info("=== E2E TestDataSeeder: done ===");
    }

    private void seedOperators() {
        // Seed operators that E2E tests reference but DataInitializer doesn't create
        insertOperatorIfAbsent("operator001", "Operator", "001", "operator001@fecredit.com.vn");
        insertOperatorIfAbsent("caseWorker01", "Case", "Worker01", "caseworker01@fecredit.com.vn");
        insertOperatorIfAbsent("readOnlyUser", "ReadOnly", "User", "readonly@fecredit.com.vn");
        insertOperatorIfAbsent("deniedUser", "Denied", "User", "denied@fecredit.com.vn");
        // Also seed OperatorProfile entries for SecurityEngine
        insertOperatorProfileIfAbsent("operator001", "Operator 001", "operator001@fecredit.com.vn", "CaseWorkers", "Operations");
        insertOperatorProfileIfAbsent("caseWorker01", "Case Worker01", "caseworker01@fecredit.com.vn", "CaseWorkers", "Operations");
        insertOperatorProfileIfAbsent("readOnlyUser", "ReadOnly User", "readonly@fecredit.com.vn", "CaseWorkers", "Operations");
        insertOperatorProfileIfAbsent("deniedUser", "Denied User", "denied@fecredit.com.vn", "CaseWorkers", "Operations");
        log.info("E2E operators seeded");
    }

    private void insertOperatorIfAbsent(String operatorId, String firstName, String lastName, String email) {
        try {
            var count = jdbc.queryForObject(
                "SELECT COUNT(*) FROM operators WHERE operator_id = ?", Integer.class, operatorId);
            if (count != null && count > 0) return;
            // Find CaseWorkers access group id
            String agId = null;
            try {
                agId = jdbc.queryForObject(
                    "SELECT id FROM access_groups WHERE group_name = 'CaseWorkers' LIMIT 1", String.class);
            } catch (Exception ignored) {}
            jdbc.update("""
                INSERT INTO operators (operator_id, first_name, last_name, email, password, access_group_id, is_active)
                VALUES (?, ?, ?, ?, ?, ?, true)
                """, operatorId, firstName, lastName, email, passwordEncoder.encode("password123"), agId);
        } catch (Exception e) {
            log.warn("Could not insert operator {}: {}", operatorId, e.getMessage());
        }
    }

    private void insertOperatorProfileIfAbsent(String operatorId, String fullName, String email,
                                                String accessGroup, String department) {
        try {
            var count = jdbc.queryForObject(
                "SELECT COUNT(*) FROM operator_profile WHERE operator_id = ?", Integer.class, operatorId);
            if (count != null && count > 0) return;
            jdbc.update("""
                INSERT INTO operator_profile (operator_id, full_name, email, password_hash,
                    default_access_group, organization, department, auth_type,
                    disabled, locked, failed_login_attempts, locale, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, 'FE Credit', ?, 'Internal', false, false, 0, 'en_US', NOW(), NOW())
                """, operatorId, fullName, email, "password123", accessGroup, department);
        } catch (Exception e) {
            log.warn("Could not insert operator profile {}: {}", operatorId, e.getMessage());
        }
    }

    private void seedRulesets() {
        insertRulesetIfAbsent("LoanApp", "01.02", "OPEN", "APPLICATION");
        insertRulesetIfAbsent("PegaFW", "08.01", "OPEN", "FRAMEWORK");
        insertRulesetIfAbsent("LockedRS", "01.01", "LOCKED", "APPLICATION");
        insertRulesetIfAbsent("AvailableRS", "01.01", "AVAILABLE", "APPLICATION");
        log.info("Rulesets seeded");
    }

    private void seedCaseTypeRule() {
        if (ruleExists("Rule-Obj-CaseType", "PersonalLoan")) return;
        var content = mapper.createObjectNode();
        content.put("name", "PersonalLoan");
        content.put("displayName", "Vay Cá Nhân");
        var stages = content.putArray("stages");
        addStage(stages, "stage1", "Thu Thập Thông Tin", "PRIMARY", "AUTO_ADVANCE");
        addStage(stages, "stage2", "Thẩm Định", "PRIMARY", "CONDITIONAL_ADVANCE");
        addStage(stages, "stage3", "Giải Ngân", "RESOLUTION", "AUTO_ADVANCE");
        insertRule("Rule-Obj-CaseType", "PersonalLoan", "Work-Loan-PersonalLoan",
            "LoanApp", "01.02", content);
        log.info("CaseType PersonalLoan seeded");
    }

    private void seedFlowRule() {
        if (ruleExists("Rule-Obj-Flow", "CollectLoanInfo")) return;
        var content = mapper.createObjectNode();
        var shapes = content.putArray("shapes");
        shapes.addObject().put("id", "start1").put("type", "START").put("x", 100).put("y", 200);
        shapes.addObject().put("id", "assign1").put("type", "ASSIGNMENT").put("x", 300).put("y", 200)
            .put("flowAction", "CollectInfo").put("router", "ToWorklist:operator001");
        shapes.addObject().put("id", "decide1").put("type", "DECISION").put("x", 500).put("y", 200)
            .put("whenRule", "IsApproved");
        shapes.addObject().put("id", "end1").put("type", "END").put("x", 700).put("y", 100)
            .put("status", "Resolved-Completed");
        shapes.addObject().put("id", "end2").put("type", "END").put("x", 700).put("y", 300)
            .put("status", "Resolved-Rejected");
        var connectors = content.putArray("connectors");
        connectors.addObject().put("id", "c1").put("from", "start1").put("to", "assign1");
        connectors.addObject().put("id", "c2").put("from", "assign1").put("to", "decide1");
        connectors.addObject().put("id", "c3").put("from", "decide1").put("to", "end1")
            .put("whenRule", "IsApproved").put("label", "Yes");
        connectors.addObject().put("id", "c4").put("from", "decide1").put("to", "end2").put("label", "No");
        insertRule("Rule-Obj-Flow", "CollectLoanInfo", "Work-Loan-PersonalLoan",
            "LoanApp", "01.02", content);
        log.info("Flow CollectLoanInfo seeded");
    }

    private void seedAdditionalFlows() {
        // SimpleFlow: Start → End
        if (!ruleExists("Rule-Obj-Flow", "SimpleFlow")) {
            var c = mapper.createObjectNode();
            var shapes = c.putArray("shapes");
            shapes.addObject().put("id", "start1").put("type", "START").put("x", 100).put("y", 200);
            shapes.addObject().put("id", "end1").put("type", "END").put("x", 300).put("y", 200)
                .put("status", "Resolved-Completed");
            var connectors = c.putArray("connectors");
            connectors.addObject().put("id", "c1").put("from", "start1").put("to", "end1");
            insertRule("Rule-Obj-Flow", "SimpleFlow", "Work-Loan", "LoanApp", "01.02", c);
            log.info("Flow SimpleFlow seeded");
        }
        // ApprovalProcess: Start → Assignment → Decision → End(Approved) / End(Rejected)
        if (!ruleExists("Rule-Obj-Flow", "ApprovalProcess")) {
            var c = mapper.createObjectNode();
            var shapes = c.putArray("shapes");
            shapes.addObject().put("id", "start1").put("type", "START").put("x", 100).put("y", 200);
            shapes.addObject().put("id", "assign1").put("type", "ASSIGNMENT").put("x", 300).put("y", 200)
                .put("flowAction", "Approve").put("router", "ToWorklist:operator001");
            shapes.addObject().put("id", "decide1").put("type", "DECISION").put("x", 500).put("y", 200)
                .put("whenRule", "IsApproved");
            shapes.addObject().put("id", "end1").put("type", "END").put("x", 700).put("y", 100)
                .put("status", "Resolved-Completed");
            shapes.addObject().put("id", "end2").put("type", "END").put("x", 700).put("y", 300)
                .put("status", "Resolved-Rejected");
            var connectors = c.putArray("connectors");
            connectors.addObject().put("id", "c1").put("from", "start1").put("to", "assign1");
            connectors.addObject().put("id", "c2").put("from", "assign1").put("to", "decide1");
            connectors.addObject().put("id", "c3").put("from", "decide1").put("to", "end1")
                .put("whenRule", "IsApproved").put("label", "Yes");
            connectors.addObject().put("id", "c4").put("from", "decide1").put("to", "end2").put("label", "No");
            insertRule("Rule-Obj-Flow", "ApprovalProcess", "Work-Loan", "LoanApp", "01.02", c);
            log.info("Flow ApprovalProcess seeded");
        }
        // SubFlow: Start → Automation → End
        if (!ruleExists("Rule-Obj-Flow", "SubFlow")) {
            var c = mapper.createObjectNode();
            var shapes = c.putArray("shapes");
            shapes.addObject().put("id", "start1").put("type", "START").put("x", 100).put("y", 200);
            shapes.addObject().put("id", "auto1").put("type", "AUTOMATION").put("x", 300).put("y", 200)
                .put("activityName", "ValidateData");
            shapes.addObject().put("id", "end1").put("type", "END").put("x", 500).put("y", 200)
                .put("status", "Resolved-Completed");
            var connectors = c.putArray("connectors");
            connectors.addObject().put("id", "c1").put("from", "start1").put("to", "auto1");
            connectors.addObject().put("id", "c2").put("from", "auto1").put("to", "end1");
            insertRule("Rule-Obj-Flow", "SubFlow", "Work-Loan", "LoanApp", "01.02", c);
            log.info("Flow SubFlow seeded");
        }
        // ForkTestFlow: Start → Fork → End
        seedSimpleFlow("ForkTestFlow");
        seedSimpleFlow("MainFlow");
        seedSimpleFlow("SplitForEachFlow");
        seedSimpleFlow("UtilityFlow");
        seedSimpleFlow("WaitFlow");
        seedSimpleFlow("DecisionFlow");
    }

    private void seedSimpleFlow(String name) {
        if (ruleExists("Rule-Obj-Flow", name)) return;
        var c = mapper.createObjectNode();
        var shapes = c.putArray("shapes");
        shapes.addObject().put("id", "start1").put("type", "START").put("x", 100).put("y", 200);
        shapes.addObject().put("id", "end1").put("type", "END").put("x", 300).put("y", 200)
            .put("status", "Resolved-Completed");
        var connectors = c.putArray("connectors");
        connectors.addObject().put("id", "c1").put("from", "start1").put("to", "end1");
        insertRule("Rule-Obj-Flow", name, "Work-Loan", "LoanApp", "01.02", c);
        log.info("Flow {} seeded", name);
    }

    private void seedDecisionTableRule() {
        if (!ruleExists("Rule-Declare-DecisionTable", "RiskAssessment")) {
            var content = mapper.createObjectNode();
            content.put("evaluationStrategy", "FIRST_HIT");
            content.put("defaultReturn", "HIGH");
            var condCols = content.putArray("conditionColumns");
            condCols.addObject().put("id", "c1").put("property", "creditScore").put("operator", ">=");
            condCols.addObject().put("id", "c2").put("property", "loanAmount").put("operator", "<=");
            var resCols = content.putArray("resultColumns");
            resCols.addObject().put("id", "r1").put("property", "riskLevel");
            var rows = content.putArray("rows");
            var row1 = rows.addObject().put("enabled", true);
            row1.putObject("conditions").put("c1", 750).put("c2", 500000000);
            row1.putObject("results").put("r1", "LOW");
            var row2 = rows.addObject().put("enabled", true);
            row2.putObject("conditions").put("c1", 650).put("c2", 200000000);
            row2.putObject("results").put("r1", "MEDIUM");
            var otherwise = content.putObject("otherwiseRow").put("enabled", true);
            otherwise.putObject("results").put("r1", "HIGH");
            insertRule("Rule-Declare-DecisionTable", "RiskAssessment", "Work-Loan",
                "LoanApp", "01.02", content);
            log.info("DecisionTable RiskAssessment seeded");
        }
        if (!ruleExists("Rule-Declare-DecisionTable", "EligibilityCheck")) {
            var content = mapper.createObjectNode();
            content.put("evaluationStrategy", "ALL_HITS");
            var condCols = content.putArray("conditionColumns");
            condCols.addObject().put("id", "c1").put("property", "creditScore").put("operator", ">=");
            var resCols = content.putArray("resultColumns");
            resCols.addObject().put("id", "r1").put("property", "eligibility");
            var rows = content.putArray("rows");
            var row1 = rows.addObject().put("enabled", true);
            row1.putObject("conditions").put("c1", 700);
            row1.putObject("results").put("r1", "CREDIT_OK");
            var row2 = rows.addObject().put("enabled", true);
            row2.putObject("conditions").put("c1", 600);
            row2.putObject("results").put("r1", "INCOME_OK");
            insertRule("Rule-Declare-DecisionTable", "EligibilityCheck", "Work-Loan",
                "LoanApp", "01.02", content);
            log.info("DecisionTable EligibilityCheck seeded");
        }
        if (!ruleExists("Rule-Declare-DecisionTable", "PricingTier")) {
            var content = mapper.createObjectNode();
            content.put("evaluationStrategy", "WEIGHTED");
            var condCols = content.putArray("conditionColumns");
            condCols.addObject().put("id", "c1").put("property", "creditScore").put("operator", ">=");
            var resCols = content.putArray("resultColumns");
            resCols.addObject().put("id", "r1").put("property", "rate");
            var rows = content.putArray("rows");
            var row1 = rows.addObject().put("enabled", true).put("weight", 2);
            row1.putObject("conditions").put("c1", 700);
            row1.putObject("results").put("r1", 5.5);
            var row2 = rows.addObject().put("enabled", true).put("weight", 1);
            row2.putObject("conditions").put("c1", 600);
            row2.putObject("results").put("r1", 7.0);
            insertRule("Rule-Declare-DecisionTable", "PricingTier", "Work-Loan",
                "LoanApp", "01.02", content);
            log.info("DecisionTable PricingTier seeded");
        }
        seedDecisionTrees();
    }

    private void seedDecisionTrees() {
        if (!ruleExists("Rule-Declare-DecisionTree", "LoanApproval")) {
            var content = mapper.createObjectNode();
            content.put("property", "creditScore");
            var branches = content.putArray("branches");
            branches.addObject().put("operator", ">=").put("value", "700")
                .putObject("result").put("result", "APPROVED");
            branches.addObject().put("operator", "<").put("value", "700")
                .putObject("result").put("result", "REJECTED");
            content.putObject("otherwise").put("result", "MANUAL_REVIEW");
            insertRule("Rule-Declare-DecisionTree", "LoanApproval", "Work-Loan",
                "LoanApp", "01.02", content);
            log.info("DecisionTree LoanApproval seeded");
        }
    }

    private void seedWhenRules() {
        if (!ruleExists("Rule-Obj-When", "IsApproved")) {
            var c = mapper.createObjectNode();
            c.put("expressionType", "SIMPLE");
            c.putArray("simpleConditions").addObject()
                .put("label", "A").put("property", "approved").put("operator", "==").put("value", "true");
            c.put("logicString", "A");
            insertRule("Rule-Obj-When", "IsApproved", "Work-Loan", "LoanApp", "01.02", c);
        }
        if (!ruleExists("Rule-Obj-When", "IsEligible")) {
            var c = mapper.createObjectNode();
            c.put("expressionType", "SIMPLE");
            var conds = c.putArray("simpleConditions");
            conds.addObject().put("label", "A").put("property", "A").put("operator", "==").put("value", "true");
            conds.addObject().put("label", "B").put("property", "B").put("operator", "==").put("value", "true");
            c.put("logicString", "A AND B");
            insertRule("Rule-Obj-When", "IsEligible", "Work-Loan", "LoanApp", "01.02", c);
        }
        if (!ruleExists("Rule-Obj-When", "HasException")) {
            var c = mapper.createObjectNode();
            c.put("expressionType", "SIMPLE");
            var conds = c.putArray("simpleConditions");
            conds.addObject().put("label", "A").put("property", "A").put("operator", "==").put("value", "true");
            conds.addObject().put("label", "B").put("property", "B").put("operator", "==").put("value", "true");
            c.put("logicString", "A OR B");
            insertRule("Rule-Obj-When", "HasException", "Work-Loan", "LoanApp", "01.02", c);
        }
        if (!ruleExists("Rule-Obj-When", "ComplexLogic")) {
            var c = mapper.createObjectNode();
            c.put("expressionType", "SIMPLE");
            var conds = c.putArray("simpleConditions");
            conds.addObject().put("label", "A").put("property", "A").put("operator", "==").put("value", "true");
            conds.addObject().put("label", "B").put("property", "B").put("operator", "==").put("value", "true");
            conds.addObject().put("label", "C").put("property", "C").put("operator", "==").put("value", "true");
            c.put("logicString", "A OR B AND C");
            insertRule("Rule-Obj-When", "ComplexLogic", "Work-Loan", "LoanApp", "01.02", c);
        }
        if (!ruleExists("Rule-Obj-When", "GroupedLogic")) {
            var c = mapper.createObjectNode();
            c.put("expressionType", "SIMPLE");
            var conds = c.putArray("simpleConditions");
            conds.addObject().put("label", "A").put("property", "A").put("operator", "==").put("value", "true");
            conds.addObject().put("label", "B").put("property", "B").put("operator", "==").put("value", "true");
            conds.addObject().put("label", "C").put("property", "C").put("operator", "==").put("value", "true");
            c.put("logicString", "(A OR B) AND C");
            insertRule("Rule-Obj-When", "GroupedLogic", "Work-Loan", "LoanApp", "01.02", c);
        }
        log.info("When Rules seeded");
    }

    private void seedSLARule() {
        if (ruleExists("Rule-Obj-SLADefinition", "DefaultSLA")) return;
        var c = mapper.createObjectNode();
        c.putObject("goal").put("value", 2).put("unit", "HOURS");
        c.putObject("deadline").put("value", 4).put("unit", "HOURS");
        c.put("initialUrgency", 10);
        insertRule("Rule-Obj-SLADefinition", "DefaultSLA", "Work-Loan", "LoanApp", "01.02", c);
        log.info("SLA DefaultSLA seeded");
    }

    private void seedViewRule() {
        if (ruleExists("Rule-HTML-Section", "PersonalLoanReview")) return;
        var c = mapper.createObjectNode();
        c.put("viewName", "PersonalLoanReview");
        c.put("layout", "ThreeColumnLayout");
        var sections = c.putArray("sections");
        var main = sections.addObject().put("id", "workArea").put("type", "FormSection").put("position", "center");
        var fields = main.putArray("fields");
        fields.addObject().put("name", "Tên KH").put("propertyRef", ".CustomerName").put("control", "TextInput").put("required", true);
        fields.addObject().put("name", "Số tiền vay").put("propertyRef", ".LoanAmount").put("control", "Currency").put("required", true);
        fields.addObject().put("name", "Loại vay").put("propertyRef", ".LoanType").put("control", "Dropdown");
        insertRule("Rule-HTML-Section", "PersonalLoanReview", "Work-Loan-PersonalLoan",
            "LoanApp", "01.02", c);
        log.info("View PersonalLoanReview seeded");
    }

    private void seedSampleCases() {
        // Seed report definitions
        seedReportRules();
        // Seed connector definitions
        seedConnectorRules();
        // Seed C-1 for E2E feature files (cases.feature uses C-1)
        insertCaseIfAbsent("C-1", "Work-Loan-PersonalLoan", "Open", TENANT_A, "lsa_admin");
        // Seed assignment for C-1
        seedAssignmentForCase("C-1", "lsa_admin");
        // Tenant A: 3 cases
        for (int i = 1; i <= 3; i++) {
            String caseId = "C-" + (90000 + i);
            insertCaseIfAbsent(caseId, "Work-Loan-PersonalLoan", "Open", TENANT_A, "operator001");
        }
        // Tenant B: 2 cases
        for (int i = 1; i <= 2; i++) {
            String caseId = "C-" + (99000 + i);
            insertCaseIfAbsent(caseId, "Work-Loan-PersonalLoan", "Open", TENANT_B, "operator002");
        }
        log.info("Sample cases seeded: C-1 + 3 for tenant-A, 2 for tenant-B");
    }

    private void seedReportRules() {
        if (!ruleExists("Rule-Obj-Report-Definition", "OpenCases")) {
            var c = mapper.createObjectNode();
            c.put("name", "OpenCases");
            c.put("appliesTo", "Work-Loan");
            c.put("reportType", "LIST");
            c.put("maxRows", 500);
            var cols = c.putArray("columns");
            cols.addObject().put("property", "case_id").put("heading", "Case ID").put("sortable", true);
            cols.addObject().put("property", "status").put("heading", "Status").put("sortable", true);
            cols.addObject().put("property", "created_at").put("heading", "Created").put("sortable", true).put("format", "date");
            insertRule("Rule-Obj-Report-Definition", "OpenCases", "@baseclass", "LoanApp", "01.02", c);
            log.info("Report OpenCases seeded");
        }
        if (!ruleExists("Rule-Obj-Report-Definition", "LoanSummary")) {
            var c = mapper.createObjectNode();
            c.put("name", "LoanSummary");
            c.put("appliesTo", "Work-Loan");
            c.put("reportType", "SUMMARY");
            c.put("maxRows", 100);
            var cols = c.putArray("columns");
            cols.addObject().put("property", "status").put("heading", "Status").put("sortable", true);
            var sums = c.putArray("summaries");
            sums.addObject().put("property", "urgency").put("function", "SUM");
            insertRule("Rule-Obj-Report-Definition", "LoanSummary", "@baseclass", "LoanApp", "01.02", c);
            log.info("Report LoanSummary seeded");
        }
    }

    private void seedConnectorRules() {
        if (!ruleExists("Rule-Connect-REST", "GetCustomer")) {
            var c = mapper.createObjectNode();
            c.put("connectorType", "REST");
            c.put("baseUrl", "http://localhost:8080");
            c.put("requestPath", "/api/v1/cases");
            c.put("httpMethod", "GET");
            c.put("connectionTimeoutMs", 5000);
            c.put("readTimeoutMs", 5000);
            insertRule("Rule-Connect-REST", "GetCustomer", "@baseclass", "LoanApp", "01.02", c);
            log.info("Connector GetCustomer seeded");
        }
        if (!ruleExists("Rule-Connect-REST", "TestableService")) {
            var c = mapper.createObjectNode();
            c.put("connectorType", "REST");
            c.put("baseUrl", "http://localhost:8080");
            c.put("requestPath", "/actuator/health");
            c.put("httpMethod", "GET");
            c.put("connectionTimeoutMs", 3000);
            c.put("readTimeoutMs", 3000);
            insertRule("Rule-Connect-REST", "TestableService", "@baseclass", "LoanApp", "01.02", c);
            log.info("Connector TestableService seeded");
        }
    }


    private void seedNotificationTemplates() {
        var count = jdbc.queryForObject(
            "SELECT COUNT(*) FROM notification_templates WHERE name = 'LoanApproved'", Integer.class);
        if (count != null && count > 0) return;
        jdbc.update("""
            INSERT INTO notification_templates (name, channel, subject_template, body_template, created_at, updated_at)
            VALUES ('LoanApproved', 'EMAIL', 'Loan {{.CaseId}} Approved', 
                    'Dear {{.Customer.Name}}, your loan {{.CaseId}} has been approved.', NOW(), NOW())
            """);
        log.info("NotificationTemplate LoanApproved seeded");
    }

    private void seedCopilotRule() {
        if (ruleExists("Rule-Agentic-Copilot", "DefaultCopilot")) return;
        var c = mapper.createObjectNode();
        c.put("persona", "ADVISOR");
        c.put("llmProvider", "OPENAI");
        c.put("modelName", "gpt-4o");
        c.put("systemPrompt", "You are a helpful BPM assistant.");
        c.put("temperature", 0.7);
        c.put("maxTokens", 2048);
        insertRule("Rule-Agentic-Copilot", "DefaultCopilot", "Work-Loan", "LoanApp", "01.02", c);
        log.info("Copilot DefaultCopilot seeded");
    }

    private void seedFlowDefinitions() {
        seedFlowDef("CollectLoanInfo", "Work-Loan-PersonalLoan");
        seedFlowDef("SimpleFlow", "Work-Loan");
        seedFlowDef("ApprovalProcess", "Work-Loan");
        seedFlowDef("SubFlow", "Work-Loan");
        seedFlowDef("ForkTestFlow", "Work-Loan");
        seedFlowDef("MainFlow", "Work-Loan");
        seedFlowDef("SplitForEachFlow", "Work-Loan");
        seedFlowDef("UtilityFlow", "Work-Loan");
        seedFlowDef("WaitFlow", "Work-Loan");
        seedFlowDef("DecisionFlow", "Work-Loan");
        log.info("Flow definitions seeded into flow_definitions table");
    }

    private void seedFlowDef(String name, String appliesTo) {
        try {
            // Read shapes/connectors from rules table
            var content = jdbc.queryForObject(
                "SELECT content FROM rules WHERE rule_type = 'Rule-Obj-Flow' AND name = ?",
                String.class, name);
            if (content == null) return;
            var node = mapper.readTree(content);
            String shapesJson = node.has("shapes") ? node.get("shapes").toString() : "[]";
            String connectorsJson = node.has("connectors") ? node.get("connectors").toString() : "[]";

            var count = jdbc.queryForObject(
                "SELECT COUNT(*) FROM flow_definitions WHERE name = ?", Integer.class, name);
            if (count != null && count > 0) {
                // Update existing record if shapes are empty
                jdbc.update("""
                    UPDATE flow_definitions SET shapes_json = ?, connectors_json = ?, updated_at = NOW()
                    WHERE name = ? AND (shapes_json IS NULL OR shapes_json = '[]')
                    """, shapesJson, connectorsJson, name);
                return;
            }
            jdbc.update("""
                INSERT INTO flow_definitions (name, ruleset_name, ruleset_version, applies_to,
                    shapes_json, connectors_json, created_by, created_at, updated_at)
                VALUES (?, 'LoanApp', '01.02', ?, ?, ?, 'system', NOW(), NOW())
                """, name, appliesTo, shapesJson, connectorsJson);
        } catch (Exception e) {
            log.warn("Could not seed flow_definitions {}: {}", name, e.getMessage());
        }
    }
    // ── Helpers ──

    private boolean ruleExists(String ruleType, String name) {
        var count = jdbc.queryForObject(
            "SELECT COUNT(*) FROM rules WHERE rule_type = ? AND name = ?",
            Integer.class, ruleType, name);
        return count != null && count > 0;
    }

    private void insertRule(String ruleType, String name, String appliesTo,
                            String rulesetName, String rulesetVersion, ObjectNode content) {
        try {
            if (ruleExists(ruleType, name)) return;
            jdbc.update("""
                INSERT INTO rules (id, rule_type, name, applies_to, version, status, content,
                    ruleset_name, ruleset_version, tenant_id, created_by, created_at, updated_at)
                VALUES (?, ?, ?, ?, '01.01.01', 'AVAILABLE', ?, ?, ?, ?, 'system', NOW(), NOW())
                """,
                UUID.randomUUID(), ruleType, name, appliesTo,
                content.toString(), rulesetName, rulesetVersion, TENANT_A);
        } catch (Exception e) {
            log.warn("Could not insert rule {}/{}: {}", ruleType, name, e.getMessage());
        }
    }

    private void insertRulesetIfAbsent(String name, String version, String status, String type) {
        try {
            var count = jdbc.queryForObject(
                "SELECT COUNT(*) FROM rulesets WHERE name = ? AND version = ?", Integer.class, name, version);
            if (count != null && count > 0) return;
            jdbc.update("""
                INSERT INTO rulesets (id, name, version, status, description, created_by, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, 'system', NOW(), NOW())
                """,
                UUID.randomUUID(), name, version, status, type + " ruleset");
        } catch (Exception e) {
            log.warn("Could not insert ruleset {}: {}", name, e.getMessage());
        }
    }

    private void seedAssignmentForCase(String caseId, String assignedTo) {
        try {
            jdbc.update("""
                INSERT INTO assignments (id, case_id, flow_name, shape_id, assigned_to, status, created_at)
                VALUES (?, ?, 'DefaultFlow', 'assign1', ?, 'OPEN', NOW())
                """, UUID.randomUUID(), caseId, assignedTo);
        } catch (Exception e) {
            log.warn("Could not seed assignment for {}: {}", caseId, e.getMessage());
        }
    }

    private void insertCaseIfAbsent(String caseId, String caseType, String status,
                                     UUID tenantId, String assignedTo) {
        try {
            var count = jdbc.queryForObject(
                "SELECT COUNT(*) FROM case_instances WHERE case_id = ?", Integer.class, caseId);
            if (count != null && count > 0) return;
            jdbc.update("""
                INSERT INTO case_instances (id, case_id, case_type, status, current_stage, urgency,
                    assigned_to, case_data, tenant_id, created_by, created_at, updated_at, version_number)
                VALUES (?, ?, ?, ?, 'Thu Thập Thông Tin', 10, ?, ?, ?, 'system', NOW(), NOW(), 0)
                """,
                UUID.randomUUID(), caseId, caseType, status, assignedTo, "{}", tenantId);
        } catch (Exception e) {
            log.warn("Could not insert case {}: {}", caseId, e.getMessage());
        }
    }

    private void addStage(com.fasterxml.jackson.databind.node.ArrayNode stages,
                          String id, String name, String type, String transition) {
        stages.addObject()
            .put("id", id).put("name", name).put("stageType", type)
            .putObject("transition").put("type", transition);
    }
}
