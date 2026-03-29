package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.Cho;
import io.cucumber.java.vi.Khi;
import io.cucumber.java.vi.Thì;
import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import io.restassured.specification.RequestSpecification;
import org.assertj.core.api.Assertions;
import vn.com.fecredit.bpm.e2e.config.DriverConfig;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.util.Map;

public class SecurityStepDefs {

    private RequestSpecification api() { return vn.com.fecredit.bpm.e2e.context.ApiHelper.api(); }

    @Cho("user {string} có role với permission {string} level {int} cho class {string}")
    public void userHasPermission(String user, String perm, int level, String cls) { /* setup */ }

    @Khi("tôi kiểm tra quyền {string} cho class {string}")
    public void checkPermission(String perm, String cls) {
        WorldContext.setLastResponse(api().get("/api/v1/rules?appliesTo=" + cls));
    }

    @Thì("kết quả là {string}")
    public void resultIs(String result) {
        if ("allowed".equals(result) || "granted".equals(result))
            Assertions.assertThat(WorldContext.getLastResponse().statusCode()).isIn(200, 201);
        else
            Assertions.assertThat(WorldContext.getLastResponse().statusCode()).isIn(401, 403);
    }

    @Cho("user {string} có privilege {string}")
    public void userHasPrivilege(String user, String privilege) { /* setup */ }

    @Khi("tôi kiểm tra privilege {string}")
    public void checkPrivilege(String privilege) {
        WorldContext.setLastResponse(api().get("/api/v1/rules"));
    }

    @Cho("tôi đã đăng nhập với tenant {string}")
    public void loggedInWithTenant(String tenantId) { /* setup */ }

    @Cho("có case {string} thuộc tenant {string}")
    public void caseExistsForTenant(String caseId, String tenantId) { /* setup */ }

    // Moved to SecurityBoundaryStepDefs

    @Khi("tôi lấy danh sách cases")
    public void getCaseList() {
        WorldContext.setLastResponse(api().get("/api/v1/rules"));
    }
}
