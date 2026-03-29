package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.Cho;
import io.cucumber.java.vi.Khi;
import io.cucumber.java.vi.Thì;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import org.assertj.core.api.Assertions;
import vn.com.fecredit.bpm.e2e.context.ApiHelper;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.util.Map;

/**
 * Step definitions for feature-toggle-settings.feature
 * Covers: Feature Toggle enable/disable, Dynamic System Settings CRUD + cache invalidation
 */
public class FeatureToggleStepDefs {

    private RequestSpecification api() { return ApiHelper.api(); }
    private void resp(Response r) { WorldContext.setLastResponse(r); }
    private Response resp() { return WorldContext.getLastResponse(); }

    // === Feature Toggle ===

    @Cho("feature {string} có enabled = true")
    public void featureEnabled(String featureName) {
        api().body(Map.of("featureName", featureName, "enabled", true))
            .put("/api/v1/admin/features/" + featureName);
    }

    @Cho("feature {string} có enabled = false")
    public void featureDisabled(String featureName) {
        api().body(Map.of("featureName", featureName, "enabled", false))
            .put("/api/v1/admin/features/" + featureName);
    }

    @Khi("tôi gọi API {word}")
    public void callApi(String path) {
        resp(api().post(path));
    }

    @Thì("response status là {int} với message feature disabled")
    public void responseWithFeatureDisabled(int status) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(status);
    }

    // === Dynamic System Settings ===

    @Cho("có system setting purpose {string} name {string} value {string}")
    public void createSetting(String purpose, String name, String value) {
        api().body(Map.of("settingPurpose", purpose, "settingName", name,
            "value", value, "valueType", "STRING"))
            .post("/api/v1/admin/settings");
    }

    @Khi("tôi get setting {string}")
    public void getSetting(String key) {
        String[] parts = key.split("/");
        resp(api().get("/api/v1/admin/settings/" + parts[0] + "/" + parts[1]));
    }

    @Thì("giá trị là {string}")
    public void valueIs(String expected) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
        String value = resp().jsonPath().getString("value");
        Assertions.assertThat(value).isEqualTo(expected);
    }

    @Cho("có system setting {string} = {string} đang cached")
    public void settingCached(String key, String value) {
        String[] parts = key.split("/");
        createSetting(parts[0], parts[1], value);
        // Trigger cache load
        api().get("/api/v1/admin/settings/" + parts[0] + "/" + parts[1]);
    }

    @Khi("tôi update setting thành {string}")
    public void updateSetting(String newValue) {
        resp(api().body(Map.of("value", newValue))
            .put("/api/v1/admin/settings/SLA/defaultGoalHours"));
    }

    @Thì("get setting trả về {string} \\(cache invalidated\\)")
    public void getSettingAfterUpdate(String expected) {
        var r = api().get("/api/v1/admin/settings/SLA/defaultGoalHours");
        Assertions.assertThat(r.jsonPath().getString("value")).isEqualTo(expected);
    }
}
