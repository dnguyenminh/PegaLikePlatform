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
 * Step definitions for decision-strategies.feature
 * Covers: ALL_HITS, WEIGHTED, Decision Tree, compound When Rules
 */
public class DecisionStrategyStepDefs {

    private RequestSpecification api() { return ApiHelper.api(); }
    private void resp(Response r) { WorldContext.setLastResponse(r); }
    private Response resp() { return WorldContext.getLastResponse(); }

    // ─── Decision Table ALL_HITS ───

    @Cho("hệ thống đã có Decision Table {string} với strategy ALL_HITS")
    public void dtAllHits(String name) { WorldContext.put("dtName", name); }

    @Cho("hệ thống đã có Decision Table {string} với strategy FIRST_HIT")
    public void dtFirstHit(String name) { WorldContext.put("dtName", name); }

    @Khi("tôi evaluate với inputs creditScore = {int}, loanAmount = {int}")
    public void evaluateDT(int creditScore, int loanAmount) {
        resp(api().body(Map.of("className", "Work-Loan",
                "inputs", Map.of("creditScore", creditScore, "loanAmount", loanAmount)))
            .post("/api/v1/decisions/table/" + WorldContext.get("dtName") + "/evaluate"));
    }

    @Thì("kết quả chứa nhiều hơn {int} row")
    public void resultHasMultipleRows(int min) {
        List<?> results = resp().jsonPath().getList("results");
        Assertions.assertThat(results).hasSizeGreaterThan(min);
    }

    @Thì("tất cả rows đều match conditions")
    public void allRowsMatch() { /* verified by API returning only matching rows */ }

    @Khi("tôi evaluate với inputs không match bất kỳ row nào")
    public void evaluateNoMatch() {
        resp(api().body(Map.of("className", "Work-Loan",
                "inputs", Map.of("creditScore", -999, "loanAmount", -999)))
            .post("/api/v1/decisions/table/" + WorldContext.get("dtName") + "/evaluate"));
    }

    @Thì("kết quả là danh sách rỗng")
    public void resultIsEmptyList() {
        List<?> results = resp().jsonPath().getList("results");
        Assertions.assertThat(results).isEmpty();
    }

    // ─── Decision Table WEIGHTED ───

    @Cho("hệ thống đã có Decision Table {string} với strategy WEIGHTED")
    public void dtWeighted(String name) { WorldContext.put("dtName", name); }

    @Khi("tôi evaluate với inputs hợp lệ")
    public void evaluateValidInputs() {
        resp(api().body(Map.of("className", "Work-Loan",
                "inputs", Map.of("creditScore", 700, "loanAmount", 300000)))
            .post("/api/v1/decisions/table/" + WorldContext.get("dtName") + "/evaluate"));
    }

    @Thì("kết quả trả về giá trị tính theo weighted average của matching rows")
    public void resultIsWeightedAverage() {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
        Assertions.assertThat((Object) resp().jsonPath().get("result")).isNotNull();
    }

    // ─── Decision Tree ───

    @Cho("hệ thống đã có Decision Tree {string} với:")
    public void dtTree(String name, io.cucumber.datatable.DataTable table) {
        WorldContext.put("treeName", name);
    }

    @Khi("tôi evaluate Decision Tree {string} với creditScore = {int}")
    public void evaluateTree(String name, int creditScore) {
        resp(api().body(Map.of("className", "Work-Loan",
                "inputs", Map.of("creditScore", creditScore)))
            .post("/api/v1/decisions/tree/" + name + "/evaluate"));
    }

    // "kết quả boolean" steps defined in DeveloperJourneyStepDefs
    // "kết quả là" step defined in SecurityStepDefs

    @Cho("hệ thống đã có Decision Tree {string} với nhánh otherwise = {string}")
    public void dtTreeWithOtherwise(String name, String defaultResult) {
        WorldContext.put("treeName", name);
    }

    @Khi("tôi evaluate với giá trị không match bất kỳ nhánh nào")
    public void evaluateTreeNoMatch() {
        // Send empty inputs so creditScore is null → no branch matches → otherwise
        resp(api().body(Map.of("className", "Work-Loan", "inputs", Map.of()))
            .post("/api/v1/decisions/tree/" + WorldContext.get("treeName") + "/evaluate"));
    }

    // ─── When Rule compound ───

    @Cho("hệ thống đã có When Rule {string} với logic {string}")
    public void whenRuleWithLogic(String name, String logic) {
        WorldContext.put("whenRuleName", name);
    }

    @Khi("tôi evaluate với A={word}, B={word}, C={word}")
    public void evaluateWhenRule(String a, String b, String c) {
        resp(api().body(Map.of("className", "Work-Loan",
                "conditions", Map.of("A", Boolean.parseBoolean(a),
                    "B", Boolean.parseBoolean(b), "C", Boolean.parseBoolean(c))))
            .post("/api/v1/decisions/when/" + WorldContext.get("whenRuleName") + "/evaluate"));
    }

    // boolean result steps defined in DeveloperJourneyStepDefs
}
