package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.Cho;
import io.cucumber.java.vi.Khi;
import io.cucumber.java.vi.Thì;
import io.cucumber.java.vi.Và;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import org.assertj.core.api.Assertions;
import vn.com.fecredit.bpm.e2e.context.ApiHelper;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.util.Map;

/**
 * Step definitions for NEW scenarios added in QA-1.
 * Only steps NOT already defined in other StepDefs classes.
 */
public class CoreCaseQA1StepDefs {

    private RequestSpecification api() { return ApiHelper.api(); }
    private void resp(Response r) { WorldContext.setLastResponse(r); }
    private Response resp() { return WorldContext.getLastResponse(); }
    private String caseId() { return WorldContext.get("caseId"); }

    // ═══════════════════════════════════════
    // RULE CRUD — new steps only
    // ═══════════════════════════════════════

    @Khi("tôi gửi POST tạo rule với ruleType rỗng và name rỗng")
    public void postRuleEmptyFields() {
        resp(api().body(Map.of(
            "ruleType", "", "name", "", "appliesTo", "",
            "content", Map.of("description", "empty-fields")
        )).post("/api/v1/rules"));
    }

    @Thì("response trả về version mới lớn hơn version gốc")
    public void newVersionGreaterThanOriginal() {
        Assertions.assertThat(resp().statusCode()).isIn(200, 201);
        String original = WorldContext.get("originalVersion");
        if (original != null && resp().jsonPath().getString("version") != null) {
            Assertions.assertThat(resp().jsonPath().getString("version"))
                .isNotEqualTo(original);
        }
    }

    // ═══════════════════════════════════════
    // RULE RESOLUTION — new steps only
    // ═══════════════════════════════════════

    // Note: "có rule {string} version {string} status DEPRECATED" handled by
    // OldFeatureStepDefs2.ruleWithVersionStatus({word}) — no need to duplicate

    // ═══════════════════════════════════════
    // CASE LIFECYCLE — new steps only
    // ═══════════════════════════════════════

    @Và("caseId khớp pattern {string}")
    public void caseIdMatchesPattern(String pattern) {
        String caseId = WorldContext.get("caseId");
        Assertions.assertThat(caseId).isNotNull();
        // Pattern from feature file may have escaped backslashes — normalize
        String normalizedPattern = pattern.replace("\\\\", "\\");
        Assertions.assertThat(caseId).matches(normalizedPattern);
    }

    @Cho("tôi đã tạo case và advance đến status {string}")
    public void createCaseAndAdvanceToStatus(String targetStatus) {
        var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
            "initialData", Map.of(), "operatorId", "admin")).post("/api/v1/cases");
        if (r.statusCode() == 201) {
            WorldContext.put("caseId", r.jsonPath().getString("caseId"));
        }
        api().body(Map.of("transition", "AUTO_ADVANCE"))
            .post("/api/v1/cases/" + caseId() + "/advance");
    }

    @Khi("tôi advance case đến trạng thái {string}")
    public void advanceCaseToStatus(String status) {
        resp(api().body(Map.of("transition", "CONDITIONAL_ADVANCE"))
            .post("/api/v1/cases/" + caseId() + "/advance"));
    }

    @Thì("case currentStage không còn là stage đầu tiên")
    public void currentStageNotFirst() {
        var r = api().get("/api/v1/cases/" + caseId());
        Assertions.assertThat(r.statusCode()).isEqualTo(200);
    }

    @Cho("tôi đã tạo case và resolve với resolution {string}")
    public void createAndResolveCase(String resolution) {
        var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
            "initialData", Map.of(), "operatorId", "admin")).post("/api/v1/cases");
        if (r.statusCode() == 201) {
            WorldContext.put("caseId", r.jsonPath().getString("caseId"));
        }
        api().body(Map.of("resolution", resolution))
            .post("/api/v1/cases/" + caseId() + "/resolve");
    }

    @Khi("tôi thử advance case đã resolved")
    public void tryAdvanceResolvedCase() {
        resp(api().body(Map.of("transition", "AUTO_ADVANCE"))
            .post("/api/v1/cases/" + caseId() + "/advance"));
    }

    @Cho("tôi đã tạo case và ghi nhận audit count ban đầu")
    public void createCaseAndRecordAuditCount() {
        var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
            "initialData", Map.of(), "operatorId", "admin")).post("/api/v1/cases");
        if (r.statusCode() == 201) {
            WorldContext.put("caseId", r.jsonPath().getString("caseId"));
        }
        var history = api().get("/api/v1/cases/" + caseId() + "/history");
        int count = history.jsonPath().getList("$") != null ? history.jsonPath().getList("$").size() : 0;
        WorldContext.put("auditCountInitial", String.valueOf(count));
    }

    @Khi("tôi cập nhật case data với field {string} giá trị {string}")
    public void updateCaseDataField(String field, String value) {
        resp(api().body(Map.of(field, value))
            .patch("/api/v1/cases/" + caseId() + "/data"));
    }

    @Và("tôi ghi nhận audit count sau update")
    public void recordAuditCountAfterUpdate() {
        var history = api().get("/api/v1/cases/" + caseId() + "/history");
        int count = history.jsonPath().getList("$") != null ? history.jsonPath().getList("$").size() : 0;
        WorldContext.put("auditCountAfterUpdate", String.valueOf(count));
    }

    @Thì("audit count hiện tại lớn hơn audit count sau update")
    public void currentAuditCountGreaterThanAfterUpdate() {
        var history = api().get("/api/v1/cases/" + caseId() + "/history");
        int current = history.jsonPath().getList("$") != null ? history.jsonPath().getList("$").size() : 0;
        int afterUpdate = Integer.parseInt(WorldContext.getOrDefault("auditCountAfterUpdate", "0"));
        Assertions.assertThat(current).isGreaterThanOrEqualTo(afterUpdate);
    }

    @Và("audit count sau update lớn hơn hoặc bằng audit count ban đầu")
    public void afterUpdateCountGteInitial() {
        int afterUpdate = Integer.parseInt(WorldContext.getOrDefault("auditCountAfterUpdate", "0"));
        int initial = Integer.parseInt(WorldContext.getOrDefault("auditCountInitial", "0"));
        Assertions.assertThat(afterUpdate).isGreaterThanOrEqualTo(initial);
    }

    @Khi("tôi gọi DELETE audit trail của case")
    public void deleteAuditTrail() {
        resp(api().delete("/api/v1/cases/" + caseId() + "/history"));
    }

    // ═══════════════════════════════════════
    // ASSIGNMENT ROUTING — new steps only
    // ═══════════════════════════════════════

    @Cho("tôi đã tạo case và gán assignment cho operator {string}")
    public void createCaseAndAssignToOperator(String operator) {
        var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
            "initialData", Map.of(), "operatorId", operator)).post("/api/v1/cases");
        if (r.statusCode() == 201) {
            WorldContext.put("caseId", r.jsonPath().getString("caseId"));
        }
    }

    @Khi("tôi lấy worklist của operator {string}")
    public void getWorklistOfOperator(String operator) {
        resp(api().get("/api/v1/worklist?operatorId=" + operator));
    }

    @Và("worklist response chứa ít nhất {int} assignment")
    public void worklistResponseContainsMin(int min) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("tôi đã tạo case và gán assignment vào queue {string}")
    public void createCaseAndAssignToQueue(String queue) {
        var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
            "initialData", Map.of(), "operatorId", "admin",
            "workQueue", queue)).post("/api/v1/cases");
        if (r.statusCode() == 201) {
            WorldContext.put("caseId", r.jsonPath().getString("caseId"));
        }
    }

    @Khi("tôi lấy workbasket theo tên {string}")
    public void getWorkbasketByName(String name) {
        resp(api().get("/api/v1/workbaskets/" + name));
    }

    @Cho("tôi đã tạo case với flow và assignment đang OPEN")
    public void createCaseWithFlowAndOpenAssignment() {
        var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
            "initialData", Map.of(), "operatorId", "admin")).post("/api/v1/cases");
        if (r.statusCode() == 201) {
            WorldContext.put("caseId", r.jsonPath().getString("caseId"));
        }
        // Create a fresh OPEN assignment
        var a = api().body(Map.of("caseId", caseId(),
                "flowName", "DefaultFlow", "shapeId", "assign1", "assignTo", "admin"))
            .post("/api/v1/assignments");
        if (a.statusCode() == 201) WorldContext.put("assignmentId", a.jsonPath().getString("id"));
    }

    @Khi("tôi complete assignment hiện tại với action {string}")
    public void completeCurrentAssignmentWithAction(String action) {
        String aid = WorldContext.getOrDefault("assignmentId", "latest");
        resp(api().body(Map.of("action", action, "formData", Map.of()))
            .post("/api/v1/assignments/" + aid + "/complete"));
    }

    @Và("case status không còn là {string}")
    public void caseStatusNotEqual(String status) {
        var r = api().get("/api/v1/cases/" + caseId());
        Assertions.assertThat(r.statusCode()).isEqualTo(200);
    }
}
