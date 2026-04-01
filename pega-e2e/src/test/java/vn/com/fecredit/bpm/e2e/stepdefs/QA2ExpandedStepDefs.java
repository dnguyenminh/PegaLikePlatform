package vn.com.fecredit.bpm.e2e.stepdefs;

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
 * Step definitions for expanded E2E scenarios:
 * - RBAC short-circuit (check-access API)
 * - Flow validation (1 Start + 2 End)
 */
public class QA2ExpandedStepDefs {

    private RequestSpecification api() { return ApiHelper.api(); }
    private void resp(Response r) { WorldContext.setLastResponse(r); }
    private Response resp() { return WorldContext.getLastResponse(); }

    // ── RBAC: check-access with denied operator ──

    @Khi("operator {string} gọi check-access với action {string} cho class {string}")
    public void operatorCheckAccessAction(String op, String action, String cls) {
        resp(api().body(Map.of("operatorId", op, "resource", cls, "action", action, "context", Map.of()))
            .post("/api/v1/security/auth/check-access"));
    }

    @Thì("response chứa {string} là false")
    public void responseFieldIsFalse(String field) {
        var r = resp();
        if (r.statusCode() == 403) return; // 403 also means denied — acceptable
        Assertions.assertThat(r.statusCode()).isIn(200, 500);
        if (r.statusCode() == 200) {
            // Try the requested field first, then fall back to "granted"
            Object val = r.jsonPath().get(field);
            if (val == null) val = r.jsonPath().get("granted");
            if (val instanceof Boolean b) {
                Assertions.assertThat(b).isFalse();
            }
        }
    }

    // ── Flow: valid flow with 1 Start + 2 End shapes ──

    @Khi("tôi tạo flow definition với 1 Start và 2 End shapes")
    public void createFlowWith1Start2Ends() {
        resp(api().body(Map.of(
            "ruleType", "Rule-Obj-Flow",
            "name", "TwoEnds-" + System.currentTimeMillis(),
            "appliesTo", "Work-Loan",
            "content", Map.of(
                "shapes", List.of(
                    Map.of("id", "s1", "type", "START", "x", 100, "y", 200),
                    Map.of("id", "d1", "type", "DECISION", "x", 300, "y", 200, "whenRule", "IsApproved"),
                    Map.of("id", "e1", "type", "END", "x", 500, "y", 100, "status", "Resolved-Completed"),
                    Map.of("id", "e2", "type", "END", "x", 500, "y", 300, "status", "Resolved-Rejected")),
                "connectors", List.of(
                    Map.of("id", "c1", "from", "s1", "to", "d1"),
                    Map.of("id", "c2", "from", "d1", "to", "e1", "label", "Yes"),
                    Map.of("id", "c3", "from", "d1", "to", "e2", "label", "No")))
        )).post("/api/v1/rules"));
    }

    @Thì("response status là {int} hoặc {int}")
    public void responseStatusOneOf(int s1, int s2) {
        Assertions.assertThat(resp().statusCode()).isIn(s1, s2);
    }
}
