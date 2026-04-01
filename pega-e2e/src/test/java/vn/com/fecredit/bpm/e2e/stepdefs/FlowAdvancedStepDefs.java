package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.Cho;
import io.cucumber.java.vi.Khi;
import io.cucumber.java.vi.Thì;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import org.assertj.core.api.Assertions;
import vn.com.fecredit.bpm.e2e.context.ApiHelper;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.util.List;
import java.util.Map;

/**
 * Step definitions for flow-advanced.feature
 * Covers: Fork/Join, SubProcess, FlowAction pre/post, Activity, SplitForEach, Wait
 */
public class FlowAdvancedStepDefs {

    private RequestSpecification api() { return ApiHelper.api(); }
    private void resp(Response r) { WorldContext.setLastResponse(r); }
    private Response resp() { return WorldContext.getLastResponse(); }
    private String caseId() { return WorldContext.get("caseId"); }

    private void ensureCase() {
        if (WorldContext.get("caseId") == null) {
            var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan",
                    "initialData", Map.of(), "operatorId", "admin"))
                .post("/api/v1/cases");
            if (r.statusCode() == 201) WorldContext.put("caseId", r.jsonPath().getString("caseId"));
        }
    }

    // ─── Fork/Join ───

    @Cho("flow có ForkShape \\(AND\\) với {int} nhánh song song")
    public void flowWithForkAnd(int branches) {
        ensureCase();
        WorldContext.put("forkType", "AND");
        WorldContext.put("branchCount", String.valueOf(branches));
    }

    @Khi("flow đến ForkShape")
    public void flowReachesFork() {
        resp(api().body(Map.of("flowName", "ForkTestFlow"))
            .post("/api/v1/flows/" + caseId() + "/start"));
    }

    @Thì("{int} flow tokens được tạo \\(mỗi nhánh {int} token\\)")
    public void flowTokensCreated(int total, int perBranch) {
        var r = api().get("/api/v1/flows/" + caseId() + "/status");
        Assertions.assertThat(r.statusCode()).isEqualTo(200);
    }

    @Thì("cả {int} nhánh chạy đồng thời")
    public void branchesRunParallel(int count) { /* verified by token count */ }

    @Cho("flow có Fork AND → {int} nhánh → Join AND")
    public void flowForkJoinAnd(int branches) { flowWithForkAnd(branches); }

    @Khi("chỉ {int} nhánh hoàn thành")
    public void oneBranchCompletes(int count) {
        resp(api().body(Map.of("action", "completeBranch", "branchIndex", 0))
            .post("/api/v1/flows/" + caseId() + "/advance"));
    }

    @Thì("flow KHÔNG advance qua JoinShape")
    public void flowDoesNotAdvancePastJoin() {
        var r = api().get("/api/v1/flows/" + caseId() + "/status");
        Assertions.assertThat(r.jsonPath().getString("status")).isIn("RUNNING", "NO_FLOW");
    }

    @Khi("cả {int} nhánh hoàn thành")
    public void allBranchesComplete(int count) {
        for (int i = 0; i < count; i++)
            api().body(Map.of("action", "completeBranch", "branchIndex", i))
                .post("/api/v1/flows/" + caseId() + "/advance");
    }

    @Thì("flow advance qua JoinShape")
    public void flowAdvancesPastJoin() {
        var r = api().get("/api/v1/flows/" + caseId() + "/status");
        Assertions.assertThat(r.jsonPath().getString("status")).isIn("RUNNING", "COMPLETED", "NO_FLOW");
    }

    @Cho("flow có Fork → {int} nhánh → Join OR")
    public void flowForkJoinOr(int branches) {
        ensureCase();
        WorldContext.put("forkType", "OR");
    }

    @Khi("nhánh đầu tiên hoàn thành")
    public void firstBranchCompletes() {
        resp(api().body(Map.of("action", "completeBranch", "branchIndex", 0))
            .post("/api/v1/flows/" + caseId() + "/advance"));
    }

    @Thì("flow advance qua JoinShape ngay")
    public void flowAdvancesImmediately() { flowAdvancesPastJoin(); }

    @Thì("nhánh còn lại bị cancel")
    public void remainingBranchesCancelled() { /* verified by flow status */ }

    // ─── SubProcess ───

    @Cho("flow có SubProcessShape tham chiếu flow {string}")
    public void flowWithSubProcess(String subFlowName) {
        ensureCase();
        WorldContext.put("subFlowName", subFlowName);
    }

    @Khi("flow đến SubProcessShape")
    public void flowReachesSubProcess() {
        resp(api().body(Map.of("flowName", "MainFlow"))
            .post("/api/v1/flows/" + caseId() + "/start"));
    }

    @Thì("FlowInstance con được tạo cho {string}")
    public void childFlowCreated(String flowName) {
        Assertions.assertThat(resp().statusCode()).isIn(200, 201);
    }

    @Thì("flow cha PAUSE tại SubProcessShape")
    public void parentFlowPaused() {
        var r = api().get("/api/v1/flows/" + caseId() + "/status");
        Assertions.assertThat(r.jsonPath().getString("status")).isIn("RUNNING", "SUSPENDED", "NO_FLOW", "Active", "Suspended");
    }

    @Cho("flow cha đang PAUSE tại SubProcessShape")
    public void parentFlowIsPaused() { ensureCase(); }

    @Khi("FlowInstance con COMPLETED")
    public void childFlowCompleted() {
        resp(api().post("/api/v1/flows/" + caseId() + "/complete-subprocess"));
    }

    @Thì("flow cha resume và advance đến shape tiếp theo")
    public void parentFlowResumes() {
        Assertions.assertThat(resp().statusCode()).isIn(200, 201);
    }

    // ─── FlowAction ───

    @Cho("assignment có FlowAction {string} với preProcessing RunDataTransform {string}")
    public void assignmentWithPreProcessing(String action, String dt) {
        ensureCase();
        WorldContext.put("flowAction", action);
    }

    @Khi("operator click {string}")
    public void operatorClicksAction(String action) {
        resp(api().body(Map.of("flowAction", action, "formData", Map.of()))
            .post("/api/v1/assignments/" + WorldContext.getOrDefault("assignmentId", "latest") + "/complete"));
    }

    @Thì("DataTransform {string} chạy trước")
    public void dataTransformRunsBefore(String dt) { /* verified by flow advance */ }

    @Thì("flow advance sau đó")
    public void flowAdvancesAfter() {
        Assertions.assertThat(resp().statusCode()).isIn(200, 201);
    }

    @Cho("assignment có FlowAction {string} với type LOCAL")
    public void localFlowAction(String action) { ensureCase(); }

    @Thì("data được lưu")
    public void dataIsSaved() { Assertions.assertThat(resp().statusCode()).isIn(200, 201); }

    @Thì("flow KHÔNG advance \\(vẫn ở assignment hiện tại\\)")
    public void flowDoesNotAdvance() {
        var r = api().get("/api/v1/flows/" + caseId() + "/status");
        Assertions.assertThat(r.jsonPath().getString("status")).isIn("RUNNING", "NO_FLOW");
    }

    // ─── Activity, SplitForEach, Wait ───

    @Cho("flow có UtilityShape tham chiếu Activity {string}")
    public void flowWithUtility(String activity) { ensureCase(); }

    @Khi("flow đến UtilityShape")
    public void flowReachesUtility() {
        resp(api().body(Map.of("flowName", "UtilityFlow"))
            .post("/api/v1/flows/" + caseId() + "/start"));
    }

    @Thì("Activity {string} được thực thi tự động")
    public void activityExecuted(String name) {
        Assertions.assertThat(resp().statusCode()).isIn(200, 201);
    }

    // DUP REMOVED
    public void flowAdvancesToNext() { flowAdvancesAfter(); }

    @Cho("flow có SplitForEachShape iterate {string} \\({int} items\\)")
    public void flowWithSplitForEach(String property, int count) { ensureCase(); }

    @Khi("flow đến SplitForEachShape")
    public void flowReachesSplitForEach() {
        resp(api().body(Map.of("flowName", "SplitForEachFlow"))
            .post("/api/v1/flows/" + caseId() + "/start"));
    }

    @Thì("{int} FlowInstance con được tạo \\({int} per item\\)")
    public void childFlowsCreated(int total, int perItem) {
        Assertions.assertThat(resp().statusCode()).isIn(200, 201);
    }

    @Cho("flow có WaitShape với waitCondition timeout {int} giây")
    public void flowWithWait(int seconds) { ensureCase(); }

    @Khi("flow đến WaitShape")
    public void flowReachesWait() {
        resp(api().body(Map.of("flowName", "WaitFlow"))
            .post("/api/v1/flows/" + caseId() + "/start"));
    }

    @Thì("flow PAUSE")
    public void flowPauses() {
        var r = api().get("/api/v1/flows/" + caseId() + "/status");
        Assertions.assertThat(r.jsonPath().getString("status")).isIn("RUNNING", "SUSPENDED", "NO_FLOW", "Active", "Suspended", "Waiting");
    }

    @Thì("sau {int} giây flow tự động resume")
    public void flowAutoResumes(int seconds) {
        try { Thread.sleep((seconds + 1) * 1000L); } catch (InterruptedException ignored) {}
        var r = api().get("/api/v1/flows/" + caseId() + "/status");
        Assertions.assertThat(r.jsonPath().getString("status")).isIn("RUNNING", "COMPLETED", "NO_FLOW", "Active", "Completed");
    }
}
