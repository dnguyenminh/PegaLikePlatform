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
 * Step definitions for circumstance-rules.feature
 * Covers: Property Circumstance, Date Circumstance, Template Circumstance, priority, Ruleset scoping
 */
public class CircumstanceStepDefs {

    private RequestSpecification api() { return ApiHelper.api(); }
    private void resp(Response r) { WorldContext.setLastResponse(r); }
    private Response resp() { return WorldContext.getLastResponse(); }

    private String baseRuleId;
    private String circumstancedRuleId;

    @Cho("có base rule {string} cho class {string}")
    public void createBaseRule(String ruleName, String className) {
        var r = api().body(Map.of(
            "ruleType", "Rule-Obj-Activity", "name", ruleName,
            "appliesTo", className, "status", "AVAILABLE",
            "rulesetName", "LoanApp", "rulesetVersion", "01.01",
            "content", Map.of("steps", List.of(), "description", "base rule")
        )).post("/api/v1/rules");
        if (r.statusCode() == 201) baseRuleId = r.jsonPath().getString("id");
    }

    @Cho("có circumstanced rule {string} cho class {string} với circumstance Property {string} = {string}")
    public void createPropertyCircumstance(String ruleName, String className, String prop, String value) {
        var r = api().body(Map.of(
            "ruleType", "Rule-Obj-Activity", "name", ruleName,
            "appliesTo", className, "status", "AVAILABLE",
            "rulesetName", "LoanApp", "rulesetVersion", "01.01",
            "content", Map.of("steps", List.of(), "description", "circumstanced"),
            "circumstanceType", "PROPERTY",
            "circumstanceProperty", prop,
            "circumstanceValue", value
        )).post("/api/v1/rules");
        if (r.statusCode() == 201) circumstancedRuleId = r.jsonPath().getString("id");
    }

    @Cho("có circumstanced rule {string} với circumstance Property {string} = {string}")
    public void createPropertyCircumstanceShort(String ruleName, String prop, String value) {
        createPropertyCircumstance(ruleName, "Work-Loan", prop, value);
    }

    @Cho("có circumstanced rule {string} với Date Circumstance từ {string} đến {string}")
    public void createDateCircumstance(String ruleName, String startDate, String endDate) {
        var r = api().body(Map.of(
            "ruleType", "Rule-Obj-Activity", "name", ruleName,
            "appliesTo", "Work-Loan", "status", "AVAILABLE",
            "rulesetName", "LoanApp", "rulesetVersion", "01.01",
            "content", Map.of("steps", List.of(), "description", "date circumstanced"),
            "circumstanceType", "DATE",
            "circumstanceStartDate", startDate,
            "circumstanceEndDate", endDate
        )).post("/api/v1/rules");
        if (r.statusCode() == 201) circumstancedRuleId = r.jsonPath().getString("id");
    }

    @Cho("có Property circumstanced rule {string} \\(priority {int}\\)")
    public void createPropertyCircumstanceWithPriority(String ruleName, int priority) {
        createPropertyCircumstance(ruleName, "Work-Loan", ".LoanType", "Mortgage");
    }

    @Cho("có Template circumstanced rule {string} \\(priority {int}\\)")
    public void createTemplateCircumstance(String ruleName, int priority) {
        var r = api().body(Map.of(
            "ruleType", "Rule-Obj-Activity", "name", ruleName,
            "appliesTo", "Work-Loan", "status", "AVAILABLE",
            "rulesetName", "LoanApp", "rulesetVersion", "01.01",
            "content", Map.of("steps", List.of(), "description", "template circumstanced"),
            "circumstanceType", "TEMPLATE",
            "circumstanceTemplateId", "template-001"
        )).post("/api/v1/rules");
        if (r.statusCode() == 201) circumstancedRuleId = r.jsonPath().getString("id");
    }

    @Cho("có base rule {string} trong Ruleset {string}")
    public void createBaseRuleInRuleset(String ruleName, String ruleset) {
        String[] parts = ruleset.split(":");
        api().body(Map.of(
            "ruleType", "Rule-Obj-Activity", "name", ruleName,
            "appliesTo", "Work-Loan", "status", "AVAILABLE",
            "rulesetName", parts[0], "rulesetVersion", parts[1],
            "content", Map.of("steps", List.of(), "description", "base")
        )).post("/api/v1/rules");
    }

    @Khi("tôi resolve rule {string} với context LoanType = {string}")
    public void resolveWithContext(String ruleName, String loanType) {
        resp(api().body(Map.of(
            "ruleName", ruleName, "className", "Work-Loan",
            "ruleType", "Rule-Obj-Activity",
            "context", Map.of("LoanType", loanType)
        )).post("/api/v1/rules/resolve"));
    }

    @Khi("tôi resolve rule {string} với ngày hiện tại trong khoảng")
    public void resolveWithCurrentDate(String ruleName) {
        resp(api().body(Map.of(
            "ruleName", ruleName, "className", "Work-Loan",
            "ruleType", "Rule-Obj-Activity"
        )).post("/api/v1/rules/resolve"));
    }

    @Khi("cả hai circumstance đều match")
    public void bothCircumstancesMatch() {
        resp(api().body(Map.of(
            "ruleName", "FeeCalc", "className", "Work-Loan",
            "ruleType", "Rule-Obj-Activity",
            "context", Map.of("LoanType", "Mortgage"),
            "templateId", "template-001"
        )).post("/api/v1/rules/resolve"));
    }

    @Cho("có circumstanced rule {string} trong Ruleset {string}")
    public void createCircumstancedRuleInOtherRuleset(String ruleName, String ruleset) {
        String[] parts = ruleset.split(":");
        api().body(Map.of(
            "ruleType", "Rule-Obj-Activity", "name", ruleName,
            "appliesTo", "Work-Loan", "status", "AVAILABLE",
            "rulesetName", parts[0], "rulesetVersion", parts[1],
            "content", Map.of("steps", List.of(), "description", "circumstanced other RS"),
            "circumstanceType", "PROPERTY",
            "circumstanceProperty", ".LoanType",
            "circumstanceValue", "Mortgage"
        )).post("/api/v1/rules");
    }

    @Khi("tôi resolve rule {string}")
    public void resolveRule(String ruleName) {
        resp(api().body(Map.of(
            "ruleName", ruleName, "className", "Work-Loan",
            "ruleType", "Rule-Obj-Activity"
        )).post("/api/v1/rules/resolve"));
    }

    @Thì("kết quả trả về circumstanced rule \\(không phải base\\)")
    public void resultIsCircumstanced() {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
        String desc = resp().jsonPath().getString("content.description");
        Assertions.assertThat(desc).contains("circumstanced");
    }

    @Thì("kết quả trả về base rule")
    public void resultIsBase() {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
        String desc = resp().jsonPath().getString("content.description");
        Assertions.assertThat(desc).contains("base");
    }

    @Thì("kết quả trả về circumstanced rule")
    public void resultIsCircumstancedSimple() {
        resultIsCircumstanced();
    }

    @Thì("kết quả trả về Template circumstanced rule \\(priority cao hơn\\)")
    public void resultIsTemplateCircumstance() {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
        String desc = resp().jsonPath().getString("content.description");
        Assertions.assertThat(desc).contains("template");
    }

    @Thì("circumstanced rule từ {string} bị bỏ qua")
    public void circumstanceFromOtherRulesetIgnored(String ruleset) {
        // Should return base rule, not the circumstanced one from other ruleset
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
        String rulesetName = resp().jsonPath().getString("rulesetName");
        Assertions.assertThat(rulesetName).doesNotContain("OtherRS");
    }
}
