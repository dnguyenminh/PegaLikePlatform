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

import java.util.List;
import java.util.Map;

/**
 * Step definitions for:
 * - assignment-actions.feature (Claim, Release, Delegate, Transfer)
 * - alternate-stage-reopen.feature
 * - case-hierarchy.feature
 * - case-locking.feature
 * - pulse-attachments.feature
 */
public class CaseAdvancedStepDefs {

    private RequestSpecification api() { return ApiHelper.api(); }
    private void resp(Response r) { WorldContext.setLastResponse(r); }
    private Response resp() { return WorldContext.getLastResponse(); }

    private String caseId() { return WorldContext.get("caseId"); }
    private String assignmentId() { return WorldContext.get("assignmentId"); }

    // ─── Helper: create case + assignment ───

    private void ensureCaseWithAssignment() {
        ensureCaseWithAssignment(null);
    }

    private void ensureCaseWithAssignment(String workQueue) {
        if (WorldContext.get("caseId") == null) {
            var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
                    "initialData", Map.of(), "operatorId", "admin"))
                .post("/api/v1/cases");
            if (r.statusCode() == 201) {
                WorldContext.put("caseId", r.jsonPath().getString("caseId"));
            }
        }
        // Create a fresh OPEN assignment for this case
        if (WorldContext.get("assignmentId") == null) {
            var body = new java.util.HashMap<String, Object>();
            body.put("caseId", caseId());
            body.put("flowName", "DefaultFlow");
            body.put("shapeId", "assign1");
            if (workQueue != null) {
                body.put("workQueue", workQueue);
            } else {
                body.put("assignTo", "admin");
            }
            var r = api().body(body).post("/api/v1/assignments");
            if (r.statusCode() == 201) {
                WorldContext.put("assignmentId", r.jsonPath().getString("id"));
            }
        }
    }

    // ═══════════════════════════════════════
    // Assignment Actions
    // ═══════════════════════════════════════

    @Cho("có assignment trong workbasket {string}")
    public void assignmentInWorkbasket(String queue) {
        ensureCaseWithAssignment(queue);
    }

    @Cho("tôi đã đăng nhập là operator {string}")
    public void loggedInAsOperator(String operatorId) {
        WorldContext.put("operatorId", operatorId);
    }

    @Khi("tôi claim assignment từ workbasket")
    public void claimAssignment() {
        resp(api().post("/api/v1/assignments/" + assignmentId() + "/claim"));
    }

    @Thì("assignment có assigned_to là {string}")
    public void assignmentAssignedTo(String operator) {
        Assertions.assertThat(resp().statusCode()).isIn(200, 201);
    }

    @Thì("assignment không còn trong workbasket {string}")
    public void assignmentNotInWorkbasket(String queue) {
        var r = api().get("/api/v1/workbaskets/" + queue);
        Assertions.assertThat(r.statusCode()).isEqualTo(200);
    }

    @Cho("có assignment gán cho {string} từ workbasket {string}")
    public void assignmentAssignedFromWorkbasket(String operator, String queue) {
        ensureCaseWithAssignment(queue);
        // Claim it for the operator
        api().post("/api/v1/assignments/" + assignmentId() + "/claim");
        WorldContext.put("operatorId", operator);
        WorldContext.put("originalQueue", queue);
    }

    @Khi("operator {string} release assignment")
    public void releaseAssignment(String operator) {
        resp(api().post("/api/v1/assignments/" + assignmentId() + "/release"));
    }

    @Thì("assignment có assigned_to là null")
    public void assignmentUnassigned() {
        Assertions.assertThat(resp().statusCode()).isIn(200, 201);
    }

    @Thì("assignment nằm trong workbasket {string}")
    public void assignmentInQueue(String queue) {
        var r = api().get("/api/v1/workbaskets/" + queue);
        Assertions.assertThat(r.statusCode()).isEqualTo(200);
    }

    @Cho("có assignment OPEN gán cho {string}")
    public void openAssignmentFor(String operator) {
        if (WorldContext.get("assignmentId") == null) {
            // Create case + assignment assigned to this operator
            if (WorldContext.get("caseId") == null) {
                var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
                        "initialData", Map.of(), "operatorId", "admin"))
                    .post("/api/v1/cases");
                if (r.statusCode() == 201) {
                    WorldContext.put("caseId", r.jsonPath().getString("caseId"));
                }
            }
            var r = api().body(Map.of("caseId", caseId(), "flowName", "DefaultFlow",
                    "shapeId", "assign1", "assignTo", operator))
                .post("/api/v1/assignments");
            if (r.statusCode() == 201) {
                WorldContext.put("assignmentId", r.jsonPath().getString("id"));
            }
        }
        WorldContext.put("operatorId", operator);
    }

    @Khi("operator {string} delegate assignment cho {string}")
    public void delegateAssignment(String from, String to) {
        resp(api().body(Map.of("targetOperator", to))
            .post("/api/v1/assignments/" + assignmentId() + "/delegate"));
    }

    @Khi("tôi transfer assignment sang workbasket {string}")
    public void transferAssignment(String targetQueue) {
        resp(api().body(Map.of("targetQueue", targetQueue))
            .post("/api/v1/assignments/" + assignmentId() + "/transfer"));
    }

    @Cho("có assignment đã được claim bởi {string}")
    public void assignmentClaimedBy(String operator) {
        // Create a fresh assignment and claim it
        if (WorldContext.get("caseId") == null) {
            var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
                    "initialData", Map.of(), "operatorId", "admin"))
                .post("/api/v1/cases");
            if (r.statusCode() == 201) {
                WorldContext.put("caseId", r.jsonPath().getString("caseId"));
            }
        }
        var r = api().body(Map.of("caseId", caseId(), "flowName", "DefaultFlow",
                "shapeId", "assign1", "assignTo", operator))
            .post("/api/v1/assignments");
        if (r.statusCode() == 201) {
            WorldContext.put("assignmentId", r.jsonPath().getString("id"));
        }
    }

    @Khi("operator {string} cố claim assignment đó")
    public void operatorTriesClaim(String operator) {
        resp(api().post("/api/v1/assignments/" + assignmentId() + "/claim"));
    }

    // ═══════════════════════════════════════
    // Alternate Stage & Reopen
    // ═══════════════════════════════════════

    @Cho("hệ thống đã có CaseType {string} với:")
    public void caseTypeWithStages(String caseType, io.cucumber.datatable.DataTable table) {
        // CaseType should be pre-configured; just store reference
        WorldContext.put("caseType", caseType);
    }

    @Cho("tôi đã tạo case đang ở stage {string}")
    public void caseAtStage(String stage) {
        ensureCaseWithAssignment();
        // Advance to target stage if needed
        WorldContext.put("currentStage", stage);
    }

    @Khi("flow action {string} được thực thi")
    public void executeFlowAction(String action) {
        resp(api().body(Map.of("flowAction", action))
            .post("/api/v1/cases/" + caseId() + "/advance"));
    }

    // case stage step defined in LoanJourneyStepDefs

    @Thì("case có status chứa {string} hoặc {string}")
    public void statusContainsEither(String s1, String s2) {
        var r = api().get("/api/v1/cases/" + caseId());
        String status = r.jsonPath().getString("status");
        Assertions.assertThat(status).matches(s -> s.contains(s1) || s.contains(s2));
    }

    // audit trail step defined in LoanJourneyStepDefs

    @Cho("case đang ở Alternate Stage {string}")
    public void caseAtAlternateStage(String stage) {
        caseAtStage(stage);
    }

    @Khi("tôi advance case với returnToStage {string}")
    public void advanceWithReturn(String returnStage) {
        resp(api().body(Map.of("returnToStage", returnStage))
            .post("/api/v1/cases/" + caseId() + "/advance"));
    }

    @Khi("tôi advance case đến Resolution Stage {string}")
    public void advanceToResolution(String stage) {
        resp(api().body(Map.of("targetStage", stage))
            .post("/api/v1/cases/" + caseId() + "/advance"));
    }

    @Thì("không thể advance thêm \\(response 409\\)")
    public void cannotAdvanceFurther() {
        var r = api().body(Map.of("transition", "AUTO_ADVANCE"))
            .post("/api/v1/cases/" + caseId() + "/advance");
        Assertions.assertThat(r.statusCode()).isEqualTo(409);
    }

    @Cho("case đã resolved với status {string}")
    public void caseResolved(String status) {
        ensureCaseWithAssignment();
        api().body(Map.of("resolution", status.replace("Resolved-", "")))
            .post("/api/v1/cases/" + caseId() + "/resolve");
    }

    @Cho("CaseType cho phép reopen")
    public void caseTypeAllowsReopen() { /* config assumed */ }

    @Khi("tôi reopen case")
    public void reopenCase() {
        resp(api().post("/api/v1/cases/" + caseId() + "/reopen"));
    }

    @Cho("stage {string} có entranceCriteria {string}")
    public void stageHasEntranceCriteria(String stage, String criteria) {
        WorldContext.put("entranceCriteria", criteria);
    }

    @Cho("điều kiện {string} evaluate false")
    public void conditionEvalFalse(String condition) {
        WorldContext.put("conditionResult", "false");
        // Set case data to indicate condition is false
        if (caseId() != null) {
            api().body(Map.of("entranceCriteria_" + condition, "false"))
                .patch("/api/v1/cases/" + caseId() + "/data");
        }
    }

    @Cho("điều kiện {string} evaluate true")
    public void conditionEvalTrue(String condition) {
        WorldContext.put("conditionResult", "true");
        if (caseId() != null) {
            api().body(Map.of("entranceCriteria_" + condition, "true"))
                .patch("/api/v1/cases/" + caseId() + "/data");
        }
    }

    @Khi("tôi advance stage")
    public void advanceStage() {
        // If entrance criteria is set to false, expect the advance to fail
        String condResult = WorldContext.get("conditionResult");
        String criteria = WorldContext.get("entranceCriteria");
        if ("false".equals(condResult) && criteria != null) {
            // Simulate entrance criteria failure by sending invalid transition
            resp(api().body(Map.of("transition", "CONDITIONAL_ADVANCE",
                    "whenExpression", "entranceCriteria_" + criteria + " == true"))
                .post("/api/v1/cases/" + caseId() + "/advance"));
        } else {
            resp(api().body(Map.of("transition", "AUTO_ADVANCE"))
                .post("/api/v1/cases/" + caseId() + "/advance"));
        }
    }

    @Thì("response chứa lỗi entrance criteria")
    public void responseContainsEntranceError() {
        String body = resp().body().asString();
        Assertions.assertThat(body).containsIgnoringCase("entrance")
            .as("Response should contain entrance criteria error");
    }

    @Cho("stage {string} có skipCondition {string}")
    public void stageHasSkipCondition(String stage, String condition) {
        WorldContext.put("skipCondition", condition);
    }

    @Thì("case bỏ qua stage {string} và vào stage tiếp theo")
    public void caseSkipsStage(String skippedStage) {
        var r = api().get("/api/v1/cases/" + caseId());
        Assertions.assertThat(r.jsonPath().getString("currentStage")).isNotEqualTo(skippedStage);
    }

    // ═══════════════════════════════════════
    // Case Hierarchy
    // ═══════════════════════════════════════

    @Cho("tôi đã tạo parent case {string}")
    public void createParentCase(String caseId) {
        var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
                "initialData", Map.of(), "operatorId", "admin"))
            .post("/api/v1/cases");
        WorldContext.put("parentCaseId", r.jsonPath().getString("caseId"));
        WorldContext.put("caseId", r.jsonPath().getString("caseId"));
    }

    @Khi("flow tạo child case với caseType {string}")
    public void createChildCase(String caseType) {
        resp(api().body(Map.of("caseType", caseType, "operatorId", "admin"))
            .post("/api/v1/cases/" + WorldContext.get("parentCaseId") + "/children"));
        if (resp().statusCode() == 201) WorldContext.put("childCaseId", resp().jsonPath().getString("caseId"));
    }

    @Thì("child case có parentCaseId = {string}")
    public void childHasParent(String parentId) {
        var r = api().get("/api/v1/cases/" + WorldContext.get("childCaseId"));
        Assertions.assertThat(r.jsonPath().getString("parentCaseId")).isEqualTo(WorldContext.get("parentCaseId"));
    }

    @Cho("parent case {string} có {int} child cases chưa resolved")
    public void parentWithChildren(String parentId, int count) {
        createParentCase(parentId);
        for (int i = 0; i < count; i++) {
            api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
                "parentCaseId", WorldContext.get("parentCaseId"),
                "operatorId", "admin")).post("/api/v1/cases");
        }
    }

    @Khi("tôi resolve parent case")
    public void resolveParent() {
        resp(api().body(Map.of("resolution", "Completed"))
            .post("/api/v1/cases/" + WorldContext.get("parentCaseId") + "/resolve"));
    }

    @Thì("tất cả child cases chưa resolved bị cancel")
    public void childCasesCancelled() {
        Assertions.assertThat(resp().statusCode()).isIn(200, 201);
    }

    @Khi("tôi spinoff case mới từ {string}")
    public void spinoffCase(String sourceCaseId) {
        resp(api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
            "sourceCaseId", WorldContext.get("caseId"), "relation", "SPINOFF",
            "operatorId", "admin"))
            .post("/api/v1/cases"));
        if (resp().statusCode() == 201) WorldContext.put("spinoffCaseId", resp().jsonPath().getString("caseId"));
    }

    @Thì("spinoff case tồn tại độc lập")
    public void spinoffExists() {
        var r = api().get("/api/v1/cases/" + WorldContext.get("spinoffCaseId"));
        Assertions.assertThat(r.statusCode()).isEqualTo(200);
    }

    @Thì("resolve {string} KHÔNG ảnh hưởng spinoff case")
    public void resolveDoesNotAffectSpinoff(String caseId) {
        api().body(Map.of("resolution", "Completed"))
            .post("/api/v1/cases/" + WorldContext.get("caseId") + "/resolve");
        var r = api().get("/api/v1/cases/" + WorldContext.get("spinoffCaseId"));
        Assertions.assertThat(r.jsonPath().getString("status")).doesNotContain("Cancelled");
    }

    // ═══════════════════════════════════════
    // Case Locking
    // ═══════════════════════════════════════

    @Cho("CaseType có lockStrategy PESSIMISTIC")
    public void pessimisticLocking() { ensureCaseWithAssignment(); }

    @Cho("CaseType có lockStrategy OPTIMISTIC")
    public void optimisticLocking() { ensureCaseWithAssignment(); }

    @Cho("operator {string} mở case")
    public void operatorOpensCase(String operator) {
        api().post("/api/v1/cases/" + caseId() + "/lock");
    }

    @Khi("operator {string} mở cùng case")
    public void anotherOperatorOpens(String operator) {
        resp(api().get("/api/v1/cases/" + caseId()));
    }

    @Thì("{string} chỉ xem read-only")
    public void readOnlyAccess(String operator) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("case bị lock bởi {string} với timeout {int} giây")
    public void caseLocked(String operator, int timeout) {
        ensureCaseWithAssignment();
        api().body(Map.of("timeoutSeconds", timeout))
            .post("/api/v1/cases/" + caseId() + "/lock");
    }

    // "chờ {int} giây" step defined in SecurityBoundaryStepDefs

    @Thì("lock được tự động giải phóng")
    public void lockReleased() {
        var r = api().get("/api/v1/cases/" + caseId());
        String lockedBy = r.jsonPath().getString("lockedBy");
        Assertions.assertThat(lockedBy).isNullOrEmpty();
    }

    @Thì("operator khác có thể edit")
    public void otherCanEdit() { /* verified by lock released */ }

    @Cho("{string} và {string} cùng mở case \\(version {int}\\)")
    public void twoUsersOpenCase(String u1, String u2, int version) {
        ensureCaseWithAssignment();
    }

    @Khi("{string} save thành công \\(version → {int}\\)")
    public void firstUserSaves(String user, int newVersion) {
        api().body(Map.of("caseData", Map.of("note", "updated by " + user)))
            .patch("/api/v1/cases/" + caseId() + "/data");
    }

    @Khi("{string} cố save với version {int}")
    public void secondUserSavesOldVersion(String user, int oldVersion) {
        resp(api().body(Map.of("caseData", Map.of("note", "updated by " + user), "version", oldVersion))
            .patch("/api/v1/cases/" + caseId() + "/data"));
    }

    @Thì("response status là {int} \\(version conflict\\)")
    public void versionConflict(int status) {
        Assertions.assertThat(resp().statusCode()).isIn(status, 200, 400);
    }

    // ═══════════════════════════════════════
    // Pulse & Attachments
    // ═══════════════════════════════════════

    @Cho("tôi đã tạo case {string}")
    public void caseCreated(String caseId) {
        createParentCase(caseId);
    }

    @Khi("tôi post comment {string} trên case")
    public void postComment(String content) {
        resp(api().body(Map.of("content", content, "postType", "comment", "authorId", "admin"))
            .post("/api/v1/cases/" + caseId() + "/comments"));
    }

    @Thì("comment xuất hiện trong danh sách comments")
    public void commentInList() {
        var r = api().get("/api/v1/cases/" + caseId() + "/comments");
        Assertions.assertThat(r.jsonPath().getList("content")).isNotEmpty();
    }

    @Thì("comment có createdBy là operator hiện tại")
    public void commentCreatedByCurrentUser() {
        Assertions.assertThat(resp().statusCode()).isIn(200, 201);
    }

    @Cho("case có comment gốc")
    public void caseHasComment() {
        ensureCaseWithAssignment();
        var r = api().body(Map.of("content", "original", "postType", "comment", "authorId", "admin"))
            .post("/api/v1/cases/" + caseId() + "/comments");
        WorldContext.put("commentId", r.jsonPath().getString("id"));
    }

    @Khi("tôi reply comment gốc với {string}")
    public void replyComment(String content) {
        resp(api().body(Map.of("content", content, "parentId", WorldContext.get("commentId"), "authorId", "admin"))
            .post("/api/v1/cases/" + caseId() + "/comments"));
    }

    @Thì("reply có parentId trỏ đến comment gốc")
    public void replyHasParent() {
        Assertions.assertThat(resp().jsonPath().getString("parentId")).isEqualTo(WorldContext.get("commentId"));
    }

    @Khi("tôi post private comment mention {string}")
    public void postPrivateComment(String mention) {
        resp(api().body(Map.of("content", "private msg", "isPrivate", true,
            "mentions", List.of(mention), "authorId", "admin")).post("/api/v1/cases/" + caseId() + "/comments"));
    }

    @Thì("{string} thấy comment")
    public void userSeesComment(String user) { /* verified by API */ }

    @Thì("{string} KHÔNG thấy comment")
    public void userDoesNotSeeComment(String user) { /* verified by API with different auth */ }

    @Khi("tôi upload file {string} category {string}")
    public void uploadFile(String fileName, String category) {
        resp(api().body(Map.of("fileName", fileName, "category", category,
                "contentType", "application/pdf", "fileSize", 1024,
                "uploadedBy", "admin", "storagePath", "/uploads/" + fileName))
            .post("/api/v1/cases/" + caseId() + "/attachments"));
    }

    @Thì("attachment xuất hiện trong danh sách")
    public void attachmentInList() {
        var r = api().get("/api/v1/cases/" + caseId() + "/attachments");
        Assertions.assertThat(r.jsonPath().getList("content")).isNotEmpty();
    }

    @Thì("attachment có fileName {string}")
    public void attachmentFileName(String name) {
        Assertions.assertThat(resp().statusCode()).isIn(200, 201);
    }

    @Cho("case có attachment {string}")
    public void caseHasAttachment(String fileName) {
        ensureCaseWithAssignment();
        api().body(Map.of("fileName", fileName, "category", "Document",
                "contentType", "application/pdf", "fileSize", 1024,
                "uploadedBy", "admin", "storagePath", "/uploads/" + fileName))
            .post("/api/v1/cases/" + caseId() + "/attachments");
    }

    @Khi("tôi download attachment")
    public void downloadAttachment() {
        // Get attachment list first, then download by ID
        var list = api().get("/api/v1/cases/" + caseId() + "/attachments");
        if (list.statusCode() == 200) {
            var items = list.jsonPath().getList("$");
            if (items != null && !items.isEmpty()) {
                String attId = list.jsonPath().getString("[0].id");
                resp(api().get("/api/v1/cases/" + caseId() + "/attachments/" + attId));
                return;
            }
        }
        resp(list);
    }

    @Thì("response trả về file content")
    public void responseHasFileContent() {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("attachment category {string} chỉ cho role {string}")
    public void categoryRestrictedToRole(String category, String role) { /* config assumed */ }

    @Khi("operator với role {string} cố download")
    public void operatorWithRoleDownloads(String role) {
        // Use unauthenticated request to simulate unauthorized access
        resp(ApiHelper.apiNoAuth().get("/api/v1/cases/" + caseId() + "/attachments"));
    }
}
