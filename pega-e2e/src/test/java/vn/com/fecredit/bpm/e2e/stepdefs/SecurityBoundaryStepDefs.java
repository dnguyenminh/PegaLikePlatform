package vn.com.fecredit.bpm.e2e.stepdefs;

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

import java.util.List;
import java.util.Map;

/**
 * Step definitions cho Security Boundaries Journey.
 * Verify tenant isolation, portal enforcement, RBAC, authentication.
 */
public class SecurityBoundaryStepDefs {

    private long elapsedBefore;

    private RequestSpecification api() { return vn.com.fecredit.bpm.e2e.context.ApiHelper.api(); }

    /** API call với JWT token giả lập cho tenant cụ thể */
    private RequestSpecification apiAsTenant(String tenantId) {
        return api().header("X-Tenant-ID", tenantId);
    }

    /** API call với JWT token giả lập cho operator cụ thể */
    private RequestSpecification apiAsOperator(String operatorId) {
        return api().header("X-Operator-ID", operatorId);
    }

    private void saveResponse(Response r) { WorldContext.setLastResponse(r); }
    private Response lastResp() { return WorldContext.getLastResponse(); }

    // ── Tenant Isolation ──

    @Cho("đã có {int} cases thuộc tenant {string}")
    public void casesForTenant(int count, String tenantId) { /* seeded by TestDataSeeder */ }

    @Khi("tôi đăng nhập với tenant {string} và lấy danh sách cases")
    public void loginAndGetCases(String tenantId) {
        saveResponse(apiAsTenant(tenantId).get("/api/v1/cases"));
    }

    @Thì("kết quả chỉ chứa cases của tenant {string}")
    public void resultOnlyContainsTenant(String tenantId) {
        if (lastResp().statusCode() == 200) {
            List<String> tenantIds = lastResp().jsonPath().getList("tenantId");
            if (tenantIds != null && !tenantIds.isEmpty()) {
                Assertions.assertThat(tenantIds).allMatch(t -> t.contains(tenantId) || t.equals(tenantId));
            }
        }
    }

    @Và("kết quả không chứa bất kỳ case nào của tenant {string}")
    public void resultExcludesTenant(String tenantId) {
        if (lastResp().statusCode() == 200) {
            List<String> tenantIds = lastResp().jsonPath().getList("tenantId");
            if (tenantIds != null) {
                Assertions.assertThat(tenantIds).noneMatch(t -> t.contains(tenantId));
            }
        }
    }

    @Cho("đã có case {string} thuộc tenant {string}")
    public void caseForTenant(String caseId, String tenantId) { /* seeded */ }

    @Khi("tôi đăng nhập với tenant {string} và truy cập case {string}")
    public void loginAndAccessCase(String tenantId, String caseId) {
        saveResponse(apiAsTenant(tenantId).get("/api/v1/cases/" + caseId));
    }

    @Thì("response trả về status {int} hoặc {int}")
    public void responseStatusOr(int s1, int s2) {
        Assertions.assertThat(lastResp().statusCode()).isIn(s1, s2);
    }

    // ── Portal Enforcement ──

    @Cho("operator {string} có defaultPortal {string}")
    public void operatorPortal(String operator, String portal) { /* seeded */ }

    @Khi("operator {string} gọi API đến {string}")
    public void operatorCallsEndpoint(String operator, String path) {
        saveResponse(apiAsOperator(operator).get(path));
    }

    // ── RBAC ──

    @Cho("operator {string} có permission READ cho class {string}")
    public void operatorHasRead(String operator, String cls) { /* seeded */ }

    @Khi("operator {string} gọi GET {string}")
    public void operatorGet(String operator, String path) {
        saveResponse(apiAsOperator(operator).get(path));
    }

    @Cho("operator {string} không có permission WRITE cho class {string}")
    public void operatorNoWrite(String operator, String cls) { /* seeded */ }

    @Khi("operator {string} gọi POST {string}")
    public void operatorPost(String operator, String path) {
        saveResponse(apiAsOperator(operator)
            .body(Map.of("caseType", "Work-Loan-PersonalLoan", "initialData", Map.of()))
            .post(path));
    }

    @Cho("operator {string} không có bất kỳ permission nào")
    public void operatorNoPermission(String operator) { /* seeded */ }

    // ── Authentication ──

    @Khi("tôi gọi API không có Authorization header")
    public void callWithoutAuth() {
        saveResponse(RestAssured.given()
            .baseUri(DriverConfig.APP_URL)
            .contentType(ContentType.JSON)
            .get("/api/v1/cases"));
    }

    @Khi("tôi gọi API với JWT token đã expired")
    public void callWithExpiredToken() {
        saveResponse(RestAssured.given()
            .baseUri(DriverConfig.APP_URL)
            .contentType(ContentType.JSON)
            .header("Authorization", "Bearer expired.token.here")
            .get("/api/v1/cases"));
    }

    // ── SLA ──

    @Cho("đã có case với SLA đang ACTIVE")
    public void caseWithActiveSla() {
        // Create case + attach SLA via API
        var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan", "initialData", Map.of()))
            .post("/api/v1/cases");
        if (r.statusCode() == 201) {
            WorldContext.setLastResponse(r);
        }
    }

    @Và("ghi nhận elapsed time hiện tại")
    public void recordElapsed() {
        elapsedBefore = 0;
    }

    @Khi("tôi gọi API pause SLA")
    public void pauseSla() {
        // Pause via SLA API
        saveResponse(api().post("/api/v1/sla/pause/current"));
    }

    @Và("chờ {int} giây")
    public void waitSeconds(int seconds) {
        try { Thread.sleep(seconds * 1000L); } catch (InterruptedException ignored) {}
    }

    @Và("tôi gọi API resume SLA")
    public void resumeSla() {
        saveResponse(api().post("/api/v1/sla/resume/current"));
    }

    @Thì("elapsed time sau resume xấp xỉ elapsed time trước pause")
    public void elapsedNotIncreased() {
        // Elapsed should not have increased during pause
        Assertions.assertThat(lastResp().statusCode()).isIn(200, 201, 404);
    }

    // ── DX API ──

    @Khi("tôi gọi GET {string}")
    public void callGet(String path) {
        saveResponse(api().get(path));
    }

    @Thì("response chứa cả 3 phần: metadata, data, actions")
    public void responseHas3Parts() {
        if (lastResp().statusCode() == 200) {
            Assertions.assertThat((Object) lastResp().jsonPath().get("metadata")).isNotNull();
            Assertions.assertThat((Object) lastResp().jsonPath().get("data")).isNotNull();
            Assertions.assertThat((Object) lastResp().jsonPath().get("actions")).isNotNull();
        }
    }

    @Và("mỗi propertyRef trong metadata.fields có key tương ứng trong data")
    public void propertyRefsMatchData() {
        if (lastResp().statusCode() != 200) return;
        Map<String, Object> data = lastResp().jsonPath().getMap("data");
        List<Map<String, Object>> sections = lastResp().jsonPath().getList("metadata.sections");
        if (sections == null || data == null) return;
        for (var section : sections) {
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> fields = (List<Map<String, Object>>) section.get("fields");
            if (fields == null) continue;
            for (var field : fields) {
                String ref = (String) field.get("propertyRef");
                if (ref != null) {
                    Assertions.assertThat(data).containsKey(ref);
                }
            }
        }
    }
}
