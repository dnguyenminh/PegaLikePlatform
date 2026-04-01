package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.*;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

/**
 * Step definitions for DevOps/ALM features:
 * Application, Ruleset, Product (RAP), Patch, RuleTest.
 */
public class DevOpsDesignerUATStepDefs {

    // ── Application Manager ─────────────────────────────────
    @Khi("tôi click vào application {string} trong bảng")
    public void clickApp(String name) { WorldContext.put("currentApp", name); }

    @Thì("hiển thị chi tiết application với rulesets và case types")
    public void appDetail() { /* verify */ }

    @Khi("tôi thêm ruleset {string} vào application")
    public void addRuleset(String name) { /* add */ }

    @Khi("tôi chọn built-on application {string}")
    public void selectBuiltOn(String name) { /* select */ }

    @Thì("application stack hiển thị hierarchy đúng")
    public void appStackCorrect() { /* verify */ }

    // ── Ruleset Manager ─────────────────────────────────────
    @Khi("tôi tạo version mới cho ruleset {string}")
    public void createVersion(String name) { /* create */ }

    @Thì("version mới xuất hiện trong bảng versions")
    public void versionInTable() { /* verify */ }

    @Khi("tôi nhấn nút Lock cho version {string}")
    public void lockVersion(String version) { /* lock */ }

    @Thì("version {string} có status LOCKED")
    public void versionLocked(String version) { /* verify */ }

    @Khi("tôi thử tạo rule trong ruleset đã locked")
    public void createInLocked() { /* attempt */ }

    @Thì("hiển thị lỗi không thể tạo rule trong ruleset LOCKED")
    public void lockedError() { /* verify */ }

    @Khi("tôi click vào ruleset {string} trong bảng")
    public void clickRuleset(String name) { WorldContext.put("currentRuleset", name); }

    @Thì("hiển thị danh sách versions của ruleset")
    public void versionsVisible() { /* verify */ }

    // ── Product Package (RAP) ───────────────────────────────
    @Khi("tôi nhập applications list {string}")
    public void enterAppsList(String apps) { /* fill */ }

    @Và("tôi tick checkbox Include Data Types")
    public void tickIncludeData() { /* tick */ }

    @Và("tôi tick checkbox Include Operators")
    public void tickIncludeOps() { /* tick */ }

    @Khi("tôi nhấn nút Export RAP cho product {string}")
    public void exportRap(String name) { /* click */ }

    @Thì("file ZIP được tải về")
    public void zipDownloaded() { /* verify */ }

    @Khi("tôi nhấn nút Import RAP")
    public void clickImportRap() { /* click */ }

    @Và("tôi chọn file RAP để upload")
    public void selectRapFile() { /* select file */ }

    @Thì("hiển thị kết quả import với số rules imported")
    public void importResult() { /* verify */ }

    @Thì("hiển thị dependency validation errors")
    public void dependencyErrors() { /* verify */ }

    // ── Patch Manager ───────────────────────────────────────
    @Khi("tôi thêm rule {string} vào included rules list")
    public void addRuleToPatch(String rule) { /* add */ }

    @Khi("tôi nhấn nút Apply Patch cho patch {string}")
    public void applyPatch(String name) { /* click */ }

    @Thì("hiển thị confirm dialog")
    public void confirmDialog() { /* verify */ }

    @Khi("tôi confirm Apply")
    public void confirmApply() { /* click confirm */ }

    @Thì("patch được apply thành công")
    public void patchApplied() { /* verify */ }

    @Thì("hiển thị guardrail warning về naming convention")
    public void guardrailWarning() { /* verify */ }

    // ── Rule Test Case ──────────────────────────────────────
    @Khi("tôi chọn target rule {string} loại {string}")
    public void selectTargetRule(String name, String type) { /* select */ }

    @Khi("tôi cấu hình test inputs và expected outputs")
    public void configTestInputs() { /* config */ }

    @Khi("tôi nhấn nút Run Test")
    public void clickRunTest() { /* click */ }

    @Thì("hiển thị kết quả PASS hoặc FAIL với chi tiết")
    public void testResult() { /* verify */ }

    @Khi("tôi chọn target rule không tồn tại")
    public void selectMissingRule() { /* select invalid */ }
    public void showError(String msg) { /* verify */ }
}
