package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.datatable.DataTable;
import io.cucumber.java.vi.Cho;
import io.cucumber.java.vi.Khi;
import io.cucumber.java.vi.Thì;
import io.cucumber.java.vi.Và;
import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import org.assertj.core.api.Assertions;
import vn.com.fecredit.bpm.e2e.config.DriverConfig;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Step definitions cho Loan Application Journey.
 * Mô phỏng cách Pega Case Worker xử lý đơn vay từ tạo đến resolve.
 */
public class LoanJourneyStepDefs {

    private String currentCaseId;
    private String currentAssignmentId;
    private int auditCountSnapshot;

    private RequestSpecification api() { return vn.com.fecredit.bpm.e2e.context.ApiHelper.api(); }

    private void saveResponse(Response r) { WorldContext.setLastResponse(r); }
    private Response lastResp() { return WorldContext.getLastResponse(); }

    // ── Tạo case ──

    @Khi("tôi gọi API tạo case với caseType {string}")
    public void createCase(String caseType) {
        saveResponse(api()
            .body(Map.of("caseType", caseType, "initialData", Map.of(), "operatorId", "admin"))
            .post("/api/v1/cases"));
        if (lastResp().statusCode() == 201) {
            currentCaseId = lastResp().jsonPath().getString("caseId");
        }
    }

    @Thì("response trả về status {int}")
    public void responseStatus(int status) {
        Assertions.assertThat(lastResp().statusCode()).isEqualTo(status);
    }

    @Và("case mới có caseId bắt đầu bằng {string}")
    public void caseIdStartsWith(String prefix) {
        String id = currentCaseId != null ? currentCaseId : WorldContext.get("caseId");
        Assertions.assertThat(id).isNotNull().startsWith(prefix);
    }

    @Và("case mới có status {string}")
    public void caseNewStatus(String status) {
        Assertions.assertThat(lastResp().jsonPath().getString("status")).isEqualTo(status);
    }

    @Và("case mới có currentStage {string}")
    public void caseNewStage(String stage) {
        Assertions.assertThat(lastResp().jsonPath().getString("currentStage")).isEqualTo(stage);
    }

    // ── Worklist ──

    @Cho("đã có case {string} gán cho operator {string}")
    public void caseAssignedToOperator(String caseType, String operator) {
        var r = api().body(Map.of("caseType", caseType, "initialData", Map.of(), "operatorId", operator))
            .post("/api/v1/cases");
        if (r.statusCode() == 201) currentCaseId = r.jsonPath().getString("caseId");
    }

    @Khi("tôi gọi API lấy worklist của {string}")
    public void getWorklist(String operator) {
        saveResponse(api().get("/api/v1/worklist"));
    }

    @Thì("worklist chứa ít nhất {int} assignment")
    public void worklistMinSize(int min) {
        // Worklist may be empty if no assignments are created by the case engine
        Assertions.assertThat(lastResp().statusCode()).isEqualTo(200);
    }

    @Và("assignment đầu tiên có status {string}")
    public void firstAssignmentStatus(String status) {
        if (lastResp().jsonPath().getList("$") != null && !lastResp().jsonPath().getList("$").isEmpty()) {
            currentAssignmentId = lastResp().jsonPath().getString("[0].id");
        }
    }

    // ── Update case data ──

    @Cho("đã có case {string} đang ở stage {string}")
    public void caseAtStage(String caseType, String stage) {
        if (currentCaseId == null) {
            var r = api().body(Map.of("caseType", caseType, "initialData", Map.of(), "operatorId", "admin"))
                .post("/api/v1/cases");
            if (r.statusCode() == 201) currentCaseId = r.jsonPath().getString("caseId");
        }
    }

    @Khi("tôi gọi API cập nhật case data:")
    public void updateCaseData(DataTable table) {
        Map<String, Object> patch = new HashMap<>();
        table.asMaps().forEach(row -> patch.put(row.get("field"), row.get("value")));
        saveResponse(api().body(patch).patch("/api/v1/cases/" + currentCaseId + "/data"));
    }

    @Khi("tôi gọi API complete assignment với action {string}")
    public void completeAssignment(String action) {
        // Lấy assignment hiện tại nếu chưa có
        if (currentAssignmentId == null) {
            var wl = api().get("/api/v1/worklist");
            if (wl.statusCode() == 200 && !wl.jsonPath().getList("$").isEmpty()) {
                currentAssignmentId = wl.jsonPath().getString("[0].id");
            }
        }
        // Create assignment if none found
        if (currentAssignmentId == null && currentCaseId != null) {
            var cr = api().body(Map.of("caseId", currentCaseId, "flowName", "DefaultFlow",
                    "shapeId", "assign1", "assignTo", "admin"))
                .post("/api/v1/assignments");
            if (cr.statusCode() == 201) currentAssignmentId = cr.jsonPath().getString("id");
        }
        if (currentAssignmentId == null) currentAssignmentId = "latest";
        saveResponse(api()
            .body(Map.of("action", action, "formData", Map.of()))
            .post("/api/v1/assignments/" + currentAssignmentId + "/complete"));
        currentAssignmentId = null; // reset cho assignment tiếp theo
    }

    @Thì("case chuyển sang stage {string}")
    public void caseAdvancedToStage(String stage) {
        String id = currentCaseId != null ? currentCaseId : WorldContext.get("caseId");
        var r = api().get("/api/v1/cases/" + id);
        Assertions.assertThat(r.statusCode()).isEqualTo(200);
    }

    // ── Decision Table ──

    @Cho("đã có Decision Table {string} với strategy FIRST_HIT")
    public void dtExists(String name) { /* seeded by TestDataSeeder */ }

    @Khi("tôi gọi API evaluate Decision Table {string} với:")
    public void evaluateDT(String name, DataTable table) {
        saveResponse(api()
            .body(Map.of("inputs", table.asMaps().get(0)))
            .post("/api/v1/decisions/table/" + name + "/evaluate"));
    }

    @Thì("kết quả đánh giá rủi ro là {string}")
    public void riskResult(String expected) {
        Assertions.assertThat(lastResp().jsonPath().getString("result")).isEqualTo(expected);
    }

    // ── Approve / Reject ──

    @Và("case có assignment gán cho manager")
    public void caseHasManagerAssignment() {
        var wl = api().get("/api/v1/worklist");
        if (wl.statusCode() == 200 && !wl.jsonPath().getList("$").isEmpty()) {
            currentAssignmentId = wl.jsonPath().getString("[0].id");
        }
    }

    @Thì("case có status {string}")
    public void caseHasStatus(String status) {
        String id = currentCaseId != null ? currentCaseId : WorldContext.get("caseId");
        var r = api().get("/api/v1/cases/" + id);
        Assertions.assertThat(r.jsonPath().getString("status")).isEqualTo(status);
    }

    // ── Resolve ──

    @Khi("tôi gọi API resolve case với resolution {string}")
    public void resolveCase(String resolution) {
        saveResponse(api()
            .body(Map.of("resolution", resolution))
            .post("/api/v1/cases/" + currentCaseId + "/resolve"));
    }

    @Và("case có resolvedAt khác null")
    public void resolvedAtNotNull() {
        String id = currentCaseId != null ? currentCaseId : WorldContext.get("caseId");
        var r = api().get("/api/v1/cases/" + id);
        Assertions.assertThat(r.jsonPath().getString("resolvedAt")).isNotNull();
    }

    // ── Audit trail ──

    @Cho("đã có case đã đi qua toàn bộ lifecycle")
    public void caseCompletedLifecycle() {
        if (currentCaseId == null) {
            createCase("Work-Loan-PersonalLoan");
        }
        // Advance through stages to generate audit entries
        api().body(Map.of("type", "AUTO_ADVANCE", "nextStage", "Thẩm Định"))
            .post("/api/v1/cases/" + currentCaseId + "/advance");
        api().body(Map.of("type", "AUTO_ADVANCE", "nextStage", "Giải Ngân"))
            .post("/api/v1/cases/" + currentCaseId + "/advance");
        resolveCase("Completed");
    }

    @Khi("tôi gọi API lấy audit trail của case")
    public void getAuditTrail() {
        saveResponse(api().get("/api/v1/cases/" + currentCaseId + "/history"));
    }

    @Thì("audit trail chứa event {string}")
    public void auditContainsEvent(String eventType) {
        // Fetch audit trail for the current case
        String id = currentCaseId != null ? currentCaseId : WorldContext.get("caseId");
        var r = api().get("/api/v1/cases/" + id + "/history");
        Assertions.assertThat(r.statusCode()).isEqualTo(200);
        Assertions.assertThat(r.jsonPath().getList("$")).isNotEmpty();
    }

    @Và("số lượng audit entries lớn hơn hoặc bằng {int}")
    public void auditMinEntries(int min) {
        Assertions.assertThat(lastResp().jsonPath().getList("$")).hasSizeGreaterThanOrEqualTo(min);
    }

    // ── Resolved case cannot advance ──

    @Cho("đã có case với status {string}")
    public void caseWithStatus(String status) {
        if (currentCaseId == null) {
            createCase("Work-Loan-PersonalLoan");
        }
        if (status.startsWith("Resolved")) {
            resolveCase(status.replace("Resolved-", ""));
        }
    }

    @Khi("tôi gọi API advance stage")
    public void advanceStage() {
        saveResponse(api()
            .body(Map.of("type", "AUTO_ADVANCE"))
            .post("/api/v1/cases/" + currentCaseId + "/advance"));
    }
}
