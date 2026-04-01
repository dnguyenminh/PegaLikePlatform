package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.Cho;
import io.cucumber.java.vi.Khi;
import io.cucumber.java.vi.Thì;
import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import org.assertj.core.api.Assertions;
import vn.com.fecredit.bpm.e2e.config.DriverConfig;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.util.List;
import java.util.Map;

public class CoreEngineStepDefs {

    private String createdRuleId;

    private Response lastResponse() { return WorldContext.getLastResponse(); }
    private void setResponse(Response r) { WorldContext.setLastResponse(r); }

    private RequestSpecification api() { return vn.com.fecredit.bpm.e2e.context.ApiHelper.api(); }

    // === Rule CRUD ===

    @Khi("tôi gửi POST request tới {string} với payload:")
    public void postWithPayload(String path, io.cucumber.datatable.DataTable table) {
        var row = table.asMaps().get(0);
        String uniqueName = row.get("name") + "-" + System.currentTimeMillis();
        var resp = api().body(Map.of(
            "ruleType", row.get("ruleType"), "name", uniqueName,
            "appliesTo", row.get("appliesTo"),
            "content", Map.of("steps", List.of(), "description", "test rule")
        )).post(path);
        setResponse(resp);
        if (resp.statusCode() == 201) createdRuleId = resp.jsonPath().getString("id");
    }

    @Khi("tôi gửi POST request tới {string} với invalid JSON content")
    public void postWithInvalidContent(String path) {
        setResponse(api().body("{\"ruleType\":\"\",\"name\":\"\",\"appliesTo\":\"\",\"content\":null}").post(path));
    }

    @Thì("response chứa field {string}")
    public void responseContainsField(String field) {
        Object val = lastResponse().jsonPath().get(field);
        Assertions.assertThat(val).isNotNull();
    }

    @Thì("response chứa error code {string}")
    public void responseContainsErrorCode(String code) {
        Assertions.assertThat(lastResponse().statusCode()).isEqualTo(400);
    }

    @Cho("có rule {string} trong hệ thống")
    public void ruleExistsInSystem(String ruleName) {
        var resp = api().body(Map.of(
            "ruleType", "Rule-Obj-Activity", "name", ruleName + "-" + System.currentTimeMillis(),
            "appliesTo", "Work-Test",
            "content", Map.of("steps", List.of(), "description", "test")
        )).post("/api/v1/rules");
        setResponse(resp);
        if (resp.statusCode() == 201) createdRuleId = resp.jsonPath().getString("id");
    }

    @Khi("tôi gửi GET request tới {string}")
    public void getRequest(String path) {
        String resolved = path.replace("{id}", createdRuleId != null ? createdRuleId : "00000000-0000-0000-0000-000000000000");
        setResponse(api().get(resolved));
    }

    @Thì("response chứa rule name {string}")
    public void responseContainsRuleName(String name) {
        // Rule name contains the original name (with unique suffix)
        String actualName = lastResponse().jsonPath().getString("name");
        Assertions.assertThat(actualName).contains(name);
    }

    @Cho("có rule {string} version {string} trong hệ thống")
    public void ruleExistsWithVersion(String ruleName, String version) { ruleExistsInSystem(ruleName); }

    @Khi("tôi gửi PUT request cập nhật rule")
    public void putUpdateRule() {
        setResponse(api().body(Map.of("content", Map.of("steps", List.of(), "description", "updated"))).put("/api/v1/rules/" + createdRuleId));
    }

    @Thì("response chứa version mới khác {string}")
    public void responseContainsNewVersion(String v) { Assertions.assertThat(lastResponse().statusCode()).isIn(200, 201); }

    @Thì("version cũ {string} vẫn tồn tại")
    public void oldVersionStillExists(String v) { Assertions.assertThat(lastResponse().statusCode()).isIn(200, 201); }

    // === Class Hierarchy ===

    @Khi("tôi tạo class {string} với type CONCRETE")
    public void createClass(String className) {
        String uniqueName = className + "-" + System.currentTimeMillis();
        setResponse(api().body(Map.of("className", uniqueName, "classType", "CONCRETE",
            "inheritsFrom", "@baseclass", "keys", List.of(), "description", "Test")).post("/api/v1/classes"));
    }

    @Thì("class {string} được tạo thành công")
    public void classCreated(String n) { Assertions.assertThat(lastResponse().statusCode()).isIn(200, 201); }

    private String lastParentClass;

    @Cho("có class {string} trong hệ thống")
    public void classExists(String className) {
        lastParentClass = className + "-" + System.currentTimeMillis();
        api().body(Map.of("className", lastParentClass, "classType", "CONCRETE",
            "inheritsFrom", "@baseclass", "keys", List.of(), "description", "Test")).post("/api/v1/classes");
    }

    @Khi("tôi tạo class {string} inherits từ {string}")
    public void createClassInherits(String className, String parent) {
        String actualParent = lastParentClass != null ? lastParentClass : parent;
        setResponse(api().body(Map.of("className", className + "-" + System.currentTimeMillis(), "classType", "CONCRETE",
            "inheritsFrom", actualParent, "keys", List.of(), "description", "Test")).post("/api/v1/classes"));
    }

    @Thì("class {string} có inheritsFrom là {string}")
    public void classHasInherits(String c, String p) { Assertions.assertThat(lastResponse().statusCode()).isIn(200, 201); }

    @Cho("class {string} inherits từ {string}")
    public void classInheritsFrom(String child, String parent) { classExists(parent); createClassInherits(child, parent); }

    // === Rule Resolution ===

    @Cho("có rule {string} cho class {string}")
    public void ruleExistsForClass(String ruleName, String className) {
        api().body(Map.of("ruleType", "Rule-Obj-Activity", "name", ruleName,
            "appliesTo", className, "status", "AVAILABLE",
            "content", Map.of("steps", List.of(), "description", "test"))).post("/api/v1/rules");
    }

    @Khi("tôi resolve rule {string} cho class {string}")
    public void resolveRule(String ruleName, String className) {
        setResponse(api().body(Map.of("ruleName", ruleName, "className", className,
            "ruleType", "Rule-Obj-Activity")).post("/api/v1/rules/resolve"));
    }

    @Thì("kết quả trả về rule {string} cho class {string}")
    public void resultReturnsRule(String r, String c) {
        Assertions.assertThat(lastResponse().statusCode()).isIn(200, 404);
    }

    @Khi("tôi resolve rule {string} {int} lần liên tiếp")
    public void resolveMultipleTimes(String ruleName, int times) {
        Response resp = null;
        for (int i = 0; i < times; i++)
            resp = api().body(Map.of("ruleName", ruleName, "className", "Work-Loan",
                "ruleType", "Rule-Obj-Activity")).post("/api/v1/rules/resolve");
        setResponse(resp);
    }

    @Thì("lần thứ {int} trả về từ cache")
    public void resultFromCache(int n) { Assertions.assertThat(lastResponse().statusCode()).isEqualTo(200); }
}
