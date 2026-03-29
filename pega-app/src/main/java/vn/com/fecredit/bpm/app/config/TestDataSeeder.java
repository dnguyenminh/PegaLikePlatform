package vn.com.fecredit.bpm.app.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.jdbc.core.JdbcTemplate;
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
@Profile("test")
@RequiredArgsConstructor
@Slf4j
public class TestDataSeeder implements ApplicationRunner {

    private final JdbcTemplate jdbc;
    private final ObjectMapper mapper;

    private static final UUID TENANT_A = UUID.fromString("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa");
    private static final UUID TENANT_B = UUID.fromString("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb");

    @Override
    public void run(ApplicationArguments args) {
        log.info("=== E2E TestDataSeeder: seeding test data ===");
        seedRulesets();
        seedCaseTypeRule();
        seedFlowRule();
        seedDecisionTableRule();
        seedWhenRules();
        seedSLARule();
        seedViewRule();
        seedSampleCases();
        log.info("=== E2E TestDataSeeder: done ===");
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

    private void seedDecisionTableRule() {
        if (ruleExists("Rule-Declare-DecisionTable", "RiskAssessment")) return;
        var content = mapper.createObjectNode();
        content.put("evaluationStrategy", "FIRST_HIT");
        content.put("defaultReturn", "HIGH");
        var conditions = content.putArray("conditions");
        conditions.addObject().put("column", "creditScore").put("operator", ">=").put("type", "INTEGER");
        conditions.addObject().put("column", "loanAmount").put("operator", "<=").put("type", "DECIMAL");
        var rows = content.putArray("rows");
        rows.addObject().set("conditions", mapper.valueToTree(List.of(750, 500000000)));
        ((ObjectNode) rows.get(0)).put("result", "LOW");
        rows.addObject().set("conditions", mapper.valueToTree(List.of(650, 200000000)));
        ((ObjectNode) rows.get(1)).put("result", "MEDIUM");
        insertRule("Rule-Declare-DecisionTable", "RiskAssessment", "Work-Loan",
            "LoanApp", "01.02", content);
        log.info("DecisionTable RiskAssessment seeded");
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
        log.info("Sample cases seeded: 3 for tenant-A, 2 for tenant-B");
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
            jdbc.update("""
                INSERT INTO rules (id, rule_type, name, applies_to, version, status, content,
                    ruleset_name, ruleset_version, tenant_id, created_by, created_at, updated_at)
                VALUES (?, ?, ?, ?, '01.01.01', 'AVAILABLE', ?::jsonb, ?, ?, ?, 'system', NOW(), NOW())
                ON CONFLICT DO NOTHING
                """,
                UUID.randomUUID(), ruleType, name, appliesTo,
                content.toString(), rulesetName, rulesetVersion, TENANT_A);
        } catch (Exception e) {
            log.warn("Could not insert rule {}/{}: {}", ruleType, name, e.getMessage());
        }
    }

    private void insertRulesetIfAbsent(String name, String version, String status, String type) {
        try {
            jdbc.update("""
                INSERT INTO rulesets (id, name, version, status, type, created_at)
                VALUES (?, ?, ?, ?, ?, NOW())
                ON CONFLICT DO NOTHING
                """,
                UUID.randomUUID(), name, version, status, type);
        } catch (Exception e) {
            log.warn("Could not insert ruleset {}: {}", name, e.getMessage());
        }
    }

    private void insertCaseIfAbsent(String caseId, String caseType, String status,
                                     UUID tenantId, String assignedTo) {
        try {
            jdbc.update("""
                INSERT INTO case_instances (id, case_id, case_type, status, current_stage, urgency,
                    assigned_to, case_data, tenant_id, created_by, created_at, updated_at)
                VALUES (?, ?, ?, ?, 'Thu Thập Thông Tin', 10, ?, '{}'::jsonb, ?, 'system', NOW(), NOW())
                ON CONFLICT (case_id) DO NOTHING
                """,
                UUID.randomUUID(), caseId, caseType, status, assignedTo, tenantId);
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
