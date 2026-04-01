package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.*;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

/**
 * Step definitions for Activity, DataTransform, FlowAction, Section, Harness,
 * SLA, Correspondence, REST Connector designers.
 */
public class SpecializedDesignerUATStepDefs {

    // ── Activity Designer ───────────────────────────────────
    @Và("Activity đã có {int} steps")
    public void activityHasSteps(int count) { /* setup */ }

    @Khi("tôi chọn Method {string} cho step mới")
    public void selectMethod(String method) { /* select */ }

    @Và("tôi nhập Label {string}")
    public void enterLabel(String label) { /* fill */ }

    @Và("tôi nhập Parameters {}")
    public void enterParams(String json) { /* fill JSON */ }

    @Thì("bảng Steps có thêm {int} dòng mới")
    public void stepsHasNewRow(int count) { /* verify */ }

    @Khi("tôi nhập Name {string}")
    public void enterName(String name) { /* fill */ }

    @Và("tôi chọn Direction {string}")
    public void selectDirection(String dir) { /* select */ }

    @Và("tôi chọn DataType {string}")
    public void selectDataType(String type) { /* select */ }

    @Và("tôi tick checkbox Required")
    public void tickRequired() { /* tick */ }

    @Thì("bảng Parameters có parameter {string} với direction {string}")
    public void paramExists(String name, String dir) { /* verify */ }

    @Và("bảng Steps hiển thị các steps hiện có")
    public void stepsShowExisting() { /* verify */ }

    @Khi("tôi sửa Label của step {int} thành {string}")
    public void editStepLabel(int step, String label) { /* edit */ }

    @Khi("tôi để trống field Method")
    public void clearMethod() { /* clear */ }

    // ── DataTransform Designer ──────────────────────────────
    @Khi("tôi chọn Type {string} cho action mới")
    public void selectActionType(String type) { /* select */ }

    @Và("tôi nhập Target {string} cho action")
    public void enterActionTarget(String target) { /* fill */ }

    @Và("tôi chọn Source Type {string}")
    public void selectSourceType(String type) { /* select */ }

    @Và("tôi nhập Source Value {string}")
    public void enterSourceValue(String value) { /* fill */ }

    @Thì("bảng Actions có {int} dòng với Type {string}")
    public void actionsHasRow(int count, String type) { /* verify */ }

    @Thì("bảng Actions có action Type {string}")
    public void actionsHasType(String type) { /* verify */ }

    @Thì("bảng Actions có action gọi Data Transform {string}")
    public void actionsCallsDT(String name) { /* verify */ }

    @Và("tôi nhập Source Value {string} \\(tên Data Transform khác\\)")
    public void enterDTRef(String name) { /* fill */ }

    @Thì("form hiển thị Target Page và Actions đã lưu")
    public void formShowsTargetAndActions() { /* verify */ }

    @Khi("tôi sửa Source Value của action {int} thành {string}")
    public void editActionSource(int idx, String value) { /* edit */ }

    // ── Section Designer ────────────────────────────────────
    @Khi("tôi thêm field mới với controlType {string} và property {string}")
    public void addFieldWithControl(String control, String prop) { /* add */ }

    @Và("tôi cấu hình dataSource {string} cho field")
    public void configDataSource(String ds) { /* config */ }

    @Thì("Section được lưu với field {string} required")
    public void sectionSavedWithRequired(String prop) { /* verify */ }

    @Thì("Section được lưu với Dropdown field có dataSource")
    public void sectionSavedWithDropdown() { /* verify */ }

    @Khi("tôi chọn layout type {string} với {int} columns")
    public void selectLayout(String type, int cols) { /* select */ }

    @Thì("Section có layout {int} cột")
    public void sectionHasColumns(int cols) { /* verify */ }

    // ── Harness Designer ────────────────────────────────────
    @Và("tôi nhập sectionRef {string} và chọn region {string}")
    public void enterSectionRef(String ref, String region) { /* fill */ }

    @Thì("danh sách Sections có {string} ở region {string}")
    public void sectionsHasRef(String ref, String region) { /* verify */ }

    @Và("tôi nhập label {string} và chọn type {string}")
    public void enterButtonLabel(String label, String type) { /* fill */ }

    @Thì("danh sách Action Buttons có {string} type {string}")
    public void buttonsHas(String label, String type) { /* verify */ }

    // ── FlowAction Designer ─────────────────────────────────
    @Và("tôi chọn Type {string} và nhập Rule Name {string}")
    public void selectTypeAndName(String type, String name) { /* fill */ }

    @Thì("bảng Pre-Processing có {string}")
    public void preProcessingHas(String name) { /* verify */ }

    @Thì("validateForm được lưu là true")
    public void validateFormTrue() { /* verify */ }

    // ── SLA Designer ────────────────────────────────────────
    @Và("tôi thấy section Goal với [data-testid={string}]")
    public void seeGoalSection(String testId) { /* verify */ }

    @Và("tôi thấy section Deadline với [data-testid={string}]")
    public void seeDeadlineSection(String testId) { /* verify */ }

    @Thì("SLA được lưu với Goal {int} {word} và Deadline {int} {word}")
    public void slaSaved(int gVal, String gUnit, int dVal, String dUnit) { /* verify */ }

    @Thì("Urgency được lưu: initial={int}, goalIncrement={int}, deadlineIncrement={int}")
    public void urgencySaved(int init, int goal, int deadline) { /* verify */ }

    @Và("tôi nhập {string} vào field Goal Urgency Increment")
    public void enterGoalIncrement(String value) { /* fill */ }

    @Và("tôi nhập {string} vào field Deadline Urgency Increment")
    public void enterDeadlineIncrement(String value) { /* fill */ }

    @Và("tôi chọn {string} cho Passed Deadline unit")
    public void selectPassedUnit(String unit) { /* select */ }

    @Và("tôi nhập {string} vào field Repeats")
    public void enterRepeats(String value) { /* fill */ }

    @Thì("Passed Deadline lặp {int} lần mỗi {int} giờ")
    public void passedDeadlineRepeats(int repeats, int hours) { /* verify */ }

    @Khi("tôi nhập Goal {string} {word} và Deadline {string} {word}")
    public void enterGoalAndDeadline(String gVal, String gUnit, String dVal, String dUnit) { /* fill */ }

    // ── Correspondence Designer ─────────────────────────────
    @Và("tôi nhập {string} vào recipient mới")
    public void enterRecipient(String addr) { /* fill */ }

    @Thì("danh sách To Addresses có {string}")
    public void toAddressesHas(String addr) { /* verify */ }

    @Và("tôi nhập Variable {string} mapping tới {string}")
    public void enterVariable(String var, String prop) { /* fill */ }

    @Thì("bảng Variables có mapping {string} → {string}")
    public void variablesHas(String var, String prop) { /* verify */ }

    // ── REST Connector Designer ─────────────────────────────
    @Và("tôi nhập Header Name {string} và Value {string}")
    public void enterHeader(String name, String value) { /* fill */ }

    @Thì("bảng Headers có {string}")
    public void headersHas(String header) { /* verify */ }

    @Và("tôi nhập Auth Profile reference")
    public void enterAuthProfile() { /* fill */ }

    @Thì("Authentication được lưu là {word}")
    public void authSaved(String type) { /* verify */ }

    @Thì("Connector được lưu thành công")
    public void connectorSaved() { /* verify */ }

    // ── CaseMatch Designer ──────────────────────────────────
    @Khi("tôi cấu hình criteria: sourceProperty {string}, targetProperty {string}, matchType {string}, weight {int}")
    public void configCriteria(String src, String tgt, String type, int weight) { /* config */ }

    @Khi("tôi thêm criteria {word} cho {string} weight {int}")
    public void addCriteria(String type, String prop, int weight) { /* add */ }

    @Thì("bảng Match Criteria có {int} dòng")
    public void criteriaHasRows(int count) { /* verify */ }

    @Khi("tôi để trống bảng criteria")
    public void clearCriteria() { /* clear */ }

    // ── Ruleset/Organization ────────────────────────────────
    @Khi("tôi nhấn nút Lock cho version hiện tại")
    public void clickLock() { /* click */ }

    @Thì("version status chuyển thành {string}")
    public void versionStatus(String status) { /* verify */ }

    @Khi("tôi thử tạo rule mới trong ruleset đã locked")
    public void tryCreateInLocked() { /* attempt */ }

    @Thì("hiển thị lỗi {string} với HTTP {int}")
    public void errorWithCode(String msg, int code) { /* verify */ }
}
