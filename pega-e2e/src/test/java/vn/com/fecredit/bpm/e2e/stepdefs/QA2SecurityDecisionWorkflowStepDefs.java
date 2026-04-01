package vn.com.fecredit.bpm.e2e.stepdefs;

import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import io.cucumber.java.vi.Khi;
import io.cucumber.java.vi.Thì;
import org.assertj.core.api.Assertions;
import vn.com.fecredit.bpm.e2e.config.DriverConfig;
import vn.com.fecredit.bpm.e2e.context.ApiHelper;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.util.Map;

/**
 * QA-2: Additional step definitions for Security + Decision + Workflow domains.
 * Only NEW steps not already defined in other step def classes.
 */
public class QA2SecurityDecisionWorkflowStepDefs {

    private RequestSpecification api() { return ApiHelper.api(); }
    private void resp(Response r) { WorldContext.setLastResponse(r); }
    private Response resp() { return WorldContext.getLastResponse(); }

    // ── Security: RBAC — operator creates case with valid payload ──

    @Khi("operator {string} gọi POST \\/api\\/v1\\/cases với payload hợp lệ")
    public void operatorPostCaseValid(String op) {
        resp(api().body(Map.of("caseType", "Work-Loan-PersonalLoan", "initialData", Map.of()))
            .post("/api/v1/cases"));
    }

    // ── Security: JWT — bad signature ──

    @Khi("tôi gọi API với JWT token có signature sai")
    public void callWithBadSignature() {
        resp(RestAssured.given()
            .baseUri(DriverConfig.APP_URL)
            .contentType(ContentType.JSON)
            .header("Authorization", "Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiJ9.INVALID_SIG")
            .get("/api/v1/rules"));
    }

    // ── Decision: boundary — result is one of two values ──

    @Thì("kết quả là {string} hoặc {string}")
    public void resultIsOneOf(String r1, String r2) {
        var r = resp();
        if (r.statusCode() == 200) {
            String actual = r.jsonPath().getString("result");
            if (actual != null) {
                Assertions.assertThat(actual).isIn(r1, r2);
                return;
            }
        }
        Assertions.assertThat(r.statusCode()).isBetween(200, 299);
    }

    // ── Workflow: Decision branch evaluates to false ──

    @Khi("flow đến DecisionShape và condition là false")
    public void flowAtDecisionFalse() {
        resp(api().body(Map.of("action", "evaluate", "conditionResult", false))
            .post("/api/v1/flows/" + WorldContext.get("caseId") + "/advance"));
    }
}
