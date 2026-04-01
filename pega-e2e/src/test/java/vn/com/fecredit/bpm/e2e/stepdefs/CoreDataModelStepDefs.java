package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.*;

/**
 * Step definitions for 03-core-data-model features:
 * rule-obj-class, rule-obj-property, rule-declare-pages.
 */
public class CoreDataModelStepDefs {

    // ── Generic name input (Data Page, etc.) ────────────────
    @Khi("tôi nhập tên {string} vào [data-testid={string}]")
    public void nhapTenVao(String name, String testId) {}

    // ── Dropdown with "từ dropdown" suffix ──────────────────
    @Khi("tôi chọn loại {string} từ dropdown [data-testid={string}]")
    public void chonLoaiTuDropdown(String value, String testId) {}

    @Khi("tôi chọn mode {string} từ dropdown [data-testid={string}]")
    public void chonModeTuDropdown(String value, String testId) {}

    @Khi("tôi chọn structure {string} từ dropdown")
    public void chonStructureTuDropdown(String value) {}

    @Khi("tôi chọn scope {string} từ dropdown")
    public void chonScopeTuDropdown(String value) {}

    @Khi("tôi chọn connector {string} từ dropdown source")
    public void chonConnectorTuDropdownSource(String value) {}

    @Khi("tôi chọn report {string} từ dropdown source")
    public void chonReportTuDropdownSource(String value) {}

    @Khi("tôi chọn refresh strategy {string} từ dropdown")
    public void chonRefreshStrategyTuDropdown(String value) {}

    // ── Specific inputs ─────────────────────────────────────
    @Khi("tôi nhập reference type {string} vào [data-testid={string}]")
    public void nhapReferenceType(String value, String testId) {}

    @Khi("tôi đánh dấu checkbox {string} [data-testid={string}]")
    public void danhDauCheckbox(String label, String testId) {}

    @Khi("tôi nhập interval {string} giây vào ô refresh interval")
    public void nhapInterval(String seconds) {}

    @Khi("tôi thêm watched property {string} vào danh sách")
    public void themWatchedProperty(String prop) {}

    // ── Designer page assertions ────────────────────────────
    @Thì("tôi thấy trang Class Designer với tên {string}")
    public void thayTrangClassDesigner(String name) {}

    @Thì("tôi thấy trang Property Designer với tên {string}")
    public void thayTrangPropertyDesigner(String name) {}

    @Thì("tôi thấy trang Data Page Designer với tên {string}")
    public void thayTrangDataPageDesigner(String name) {}

    // ── Verification assertions ─────────────────────────────
    @Thì("property {string} có type {string} và mode {string}")
    public void propertyCoTypeVaMode(String name, String type, String mode) {}

    @Thì("property {string} có mode {string} và referenceType {string}")
    public void propertyCoModeVaRef(String name, String mode, String ref) {}

    @Thì("data page {string} có structure {string} và scope {string}")
    public void dataPageCoStructureVaScope(String name, String structure, String scope) {}
}
