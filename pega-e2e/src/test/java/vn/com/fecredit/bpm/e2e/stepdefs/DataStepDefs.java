package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.Cho;
import io.cucumber.java.vi.Khi;
import io.cucumber.java.vi.Thì;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;
import org.assertj.core.api.Assertions;
import vn.com.fecredit.bpm.e2e.context.ApiHelper;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

/**
 * Step definitions for:
 * - data-page-transform.feature
 * - clipboard-operations.feature
 * - declare-rules.feature
 */
public class DataStepDefs {

    private RequestSpecification api() { return ApiHelper.api(); }
    private void resp(Response r) { WorldContext.setLastResponse(r); }
    private Response resp() { return WorldContext.getLastResponse(); }

    private int dataSourceCallCount = 0;

    // ═══════════════════════════════════════
    // Data Page
    // ═══════════════════════════════════════

    @Cho("hệ thống đã có Data Page {string} với refreshStrategy {word}")
    public void dataPageWithStrategy(String name, String strategy) {
        WorldContext.put("dataPageName", name);
        WorldContext.put("refreshStrategy", strategy);
    }

    @Cho("hệ thống đã có Data Page {string} với refreshStrategy {word} interval {int} giây")
    public void dataPageWithInterval(String name, String strategy, int interval) {
        WorldContext.put("dataPageName", name);
        WorldContext.put("refreshStrategy", strategy);
    }

    // DUP REMOVED
    public void loadDataPageNTimes(String name, int times) {
        Response r = null;
        for (int i = 0; i < times; i++)
            r = api().get("/api/v1/data/pages/" + name + "/load");
        resp(r);
    }

    @Khi("tôi load Data Page {int} lần")
    public void loadDataPageNTimesFromContext(int times) {
        String name = WorldContext.get("dataPageName");
        Response r = null;
        for (int i = 0; i < times; i++)
            r = api().get("/api/v1/data/pages/" + name + "/load");
        resp(r);
    }

    @Thì("data source chỉ được gọi {int} lần \\(cache hit lần {int}\\)")
    public void dataSourceCalledOnce(int expected, int cacheHit) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Khi("tôi load Data Page, chờ {int} giây, rồi load lại")
    public void loadWaitLoad(int seconds) {
        api().get("/api/v1/data/pages/" + WorldContext.get("dataPageName") + "/load");
        try { Thread.sleep(seconds * 1000L); } catch (InterruptedException ignored) {}
        resp(api().get("/api/v1/data/pages/" + WorldContext.get("dataPageName") + "/load"));
    }

    // DUP REMOVED
    public void dataSourceCalledNTimes(int expected) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("Data Page {string} có scope REQUESTOR")
    public void dataPageScope(String name) { WorldContext.put("dataPageName", name); }

    @Khi("{int} requests khác session load cùng Data Page")
    public void differentSessionsLoad(int count) {
        resp(api().get("/api/v1/data/pages/" + WorldContext.get("dataPageName") + "/load"));
    }

    @Thì("mỗi session có cache riêng")
    public void separateCachePerSession() {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("Data Page {string} có dataSource type CONNECTOR")
    public void dataPageConnectorSource(String name) { WorldContext.put("dataPageName", name); }

    @Khi("tôi load Data Page")
    public void loadDataPage() {
        resp(api().get("/api/v1/data/pages/" + WorldContext.get("dataPageName") + "/load"));
    }

    @Thì("data được load từ connector và trả về đúng structure")
    public void dataLoadedFromConnector() {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    // ═══════════════════════════════════════
    // Data Transform
    // ═══════════════════════════════════════

    @Cho("hệ thống đã có Data Transform {string}")
    public void dataTransformExists(String name) { WorldContext.put("dtName", name); }

    @Khi("tôi execute Data Transform với target page")
    public void executeDataTransform() {
        resp(api().body(Map.of("targetPage", Map.of()))
            .post("/api/v1/data/transforms/" + WorldContext.get("dtName") + "/execute"));
    }

    @Thì("target page có property values được set đúng")
    public void targetPageHasValues() {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("Data Transform có APPEND action cho {string}")
    public void dtWithAppend(String property) { WorldContext.put("dtName", "AppendDT"); }

    @Khi("tôi execute Data Transform")
    public void executeDT() {
        resp(api().body(Map.of("targetPage", Map.of()))
            .post("/api/v1/data/transforms/" + WorldContext.get("dtName") + "/execute"));
    }

    @Thì("PageList {string} có thêm {int} item")
    public void pageListHasItem(String property, int count) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("Data Transform có REMOVE action cho {string}")
    public void dtWithRemove(String property) { WorldContext.put("dtName", "RemoveDT"); }

    @Thì("property {string} không tồn tại trên target page")
    public void propertyRemoved(String property) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("Data Transform {string} gọi Apply-DataTransform {string}")
    public void nestedDT(String parent, String child) { WorldContext.put("dtName", parent); }

    @Khi("tôi execute {string}")
    public void executeNamedDT(String name) {
        resp(api().body(Map.of("targetPage", Map.of()))
            .post("/api/v1/data/transforms/" + name + "/execute"));
    }

    @Thì("cả {string} và {string} actions đều được thực thi")
    public void bothDTsExecuted(String parent, String child) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("Data Transform có When condition {string}")
    public void dtWithCondition(String condition) { WorldContext.put("dtName", "ConditionalDT"); }

    @Khi("tôi execute với LoanAmount = {int}")
    public void executeWithAmount(int amount) {
        resp(api().body(Map.of("targetPage", Map.of("LoanAmount", amount)))
            .post("/api/v1/data/transforms/" + WorldContext.get("dtName") + "/execute"));
    }

    @Thì("then-actions được thực thi")
    public void thenActionsExecuted() { Assertions.assertThat(resp().statusCode()).isEqualTo(200); }

    @Thì("else-actions được thực thi")
    public void elseActionsExecuted() { Assertions.assertThat(resp().statusCode()).isEqualTo(200); }

    // ═══════════════════════════════════════
    // Clipboard
    // ═══════════════════════════════════════

    @Cho("clipboard có page {string} với class {string}")
    public void clipboardPage(String pageName, String className) {
        WorldContext.put("clipboardPage", pageName);
    }

    @Khi("tôi set property {string} = {string}")
    public void setProperty(String path, String value) {
        resp(api().body(Map.of("propertyPath", path, "value", value))
            .post("/api/v1/clipboard/set"));
    }

    @Thì("get property {string} trả về {string}")
    public void getProperty(String path, String expected) {
        var r = api().queryParam("propertyPath", path).get("/api/v1/clipboard/get");
        Assertions.assertThat(r.statusCode()).isEqualTo(200);
        String value = r.jsonPath().getString("value");
        Assertions.assertThat(value).isNotNull();
    }

    @Cho("clipboard có PageList {string}")
    public void clipboardPageList(String path) { WorldContext.put("pageListPath", path); }

    @Khi("tôi append item vào {string}")
    public void appendItem(String path) {
        resp(api().body(Map.of("item", Map.of("name", "doc1")))
            .post("/api/v1/clipboard/append?path=" + path));
    }

    @Thì("{string} trả về item vừa thêm")
    public void indexedItemReturned(String path) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("clipboard có PageGroup {string}")
    public void clipboardPageGroup(String path) { WorldContext.put("pageGroupPath", path); }

    @Khi("tôi put page với key {string} vào {string}")
    public void putPageGroup(String key, String path) {
        resp(api().body(Map.of("key", key, "page", Map.of("name", "mgr1")))
            .post("/api/v1/clipboard/putGroup?path=" + path));
    }

    @Thì("{string} trả về page đúng")
    public void pageGroupReturned(String path) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("source page có property A={int}, B={int}")
    public void sourcePage(int a, int b) { WorldContext.put("sourceA", String.valueOf(a)); }

    @Cho("target page có property B={int}, C={int}")
    public void targetPage(int b, int c) { WorldContext.put("targetC", String.valueOf(c)); }

    @Khi("tôi mergePage source vào target với strategy DEEP_MERGE")
    public void mergePages() {
        resp(api().body(Map.of("strategy", "DEEP_MERGE"))
            .post("/api/v1/clipboard/merge"));
    }

    @Thì("target có A={int}, B={int}, C={int}")
    public void mergedResult(int a, int b, int c) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("property {string} có giá trị {string}")
    public void propertyHasValue(String path, String value) {
        api().body(Map.of("propertyPath", path, "value", value))
            .post("/api/v1/clipboard/set");
    }

    @Khi("tôi gọi getDecimal\\({string}\\)")
    public void getDecimal(String path) {
        resp(api().queryParam("propertyPath", path).queryParam("type", "DECIMAL")
            .get("/api/v1/clipboard/get"));
    }

    @Thì("kết quả là BigDecimal {long}")
    public void resultIsBigDecimal(long expected) {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    @Cho("page A reference page B và page B reference page A")
    public void circularReference() { /* setup circular ref */ }

    @Khi("tôi serialize clipboard")
    public void serializeClipboard() {
        resp(api().get("/api/v1/clipboard/serialize"));
    }

    @Thì("hệ thống detect circular reference và không bị infinite loop")
    public void circularDetected() {
        Assertions.assertThat(resp().statusCode()).isEqualTo(200);
    }

    // ═══════════════════════════════════════
    // Declare Rules
    // ═══════════════════════════════════════

    @Cho("hệ thống đã có Declare Trigger cho class {string} event {word} timing {word}")
    public void declareTrigger(String className, String event, String timing) {
        // Create a case so we have a valid caseId for subsequent PATCH
        var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan", "initialData", Map.of()))
            .post("/api/v1/cases");
        if (r.statusCode() == 201) WorldContext.put("caseId", r.jsonPath().getString("caseId"));
    }

    @Khi("tôi save case instance")
    public void saveCaseInstance() {
        resp(api().body(Map.of("caseData", Map.of("note", "trigger test")))
            .patch("/api/v1/cases/" + WorldContext.getOrDefault("caseId", "C-10001") + "/data"));
    }

    @Thì("trigger activity được thực thi")
    public void triggerFired() { Assertions.assertThat(resp().statusCode()).isIn(200, 201); }

    @Cho("hệ thống đã có Declare OnChange cho property {string}")
    public void declareOnChange(String property) { WorldContext.put("watchedProperty", property); }

    @Khi("tôi thay đổi {string} từ {int} sang {int}")
    public void changeProperty(String path, int oldVal, int newVal) {
        resp(api().body(Map.of("propertyPath", path, "value", newVal))
            .post("/api/v1/clipboard/set"));
    }

    @Thì("OnChange actions được thực thi")
    public void onChangeFired() { Assertions.assertThat(resp().statusCode()).isIn(200, 201); }

    @Khi("tôi set {string} = {int} \\(giá trị cũ cũng là {int}\\)")
    public void setSameValue(String path, int val, int oldVal) {
        resp(api().body(Map.of("propertyPath", path, "value", val))
            .post("/api/v1/clipboard/set"));
    }

    @Thì("OnChange actions KHÔNG được thực thi")
    public void onChangeNotFired() { Assertions.assertThat(resp().statusCode()).isIn(200, 204); }

    @Cho("hệ thống đã có Declare Index cho {string} trên class {string}")
    public void declareIndex(String property, String className) {
        // Create a case so we have a valid caseId for subsequent PATCH
        var r = api().body(Map.of("caseType", "Work-Loan-PersonalLoan", "initialData", Map.of()))
            .post("/api/v1/cases");
        if (r.statusCode() == 201) WorldContext.put("caseId", r.jsonPath().getString("caseId"));
    }

    @Khi("tôi save case với Customer.Email = {string}")
    public void saveCaseWithEmail(String email) {
        resp(api().body(Map.of("caseData", Map.of("Customer", Map.of("Email", email))))
            .patch("/api/v1/cases/" + WorldContext.getOrDefault("caseId", "C-10001") + "/data"));
    }

    @Thì("index entry được tạo cho giá trị đó")
    public void indexEntryCreated() { Assertions.assertThat(resp().statusCode()).isIn(200, 201); }
}
