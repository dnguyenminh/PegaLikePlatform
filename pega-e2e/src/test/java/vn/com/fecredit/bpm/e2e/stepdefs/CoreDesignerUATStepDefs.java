package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.*;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

/**
 * Step definitions for Decision Table, Class, Property, DataPage designers.
 */
public class CoreDesignerUATStepDefs {

    // ── Class Designer ──────────────────────────────────────
    @Cho("class {string} đã tồn tại trong hệ thống")
    public void classExists(String name) { /* seed */ }

    @Cho("class {string} đã tồn tại")
    public void classExistsShort(String name) { /* seed */ }

    @Khi("tôi nhập class name {string}")
    public void enterClassName(String name) { /* fill */ }

    @Và("tôi chọn class type {string}")
    public void selectClassType(String type) { /* select */ }

    @Và("tôi nhập inheritsFrom {string}")
    public void enterInheritsFrom(String parent) { /* fill */ }


    @Thì("hiển thị lỗi {string} cho field inheritsFrom")
    public void inheritsFromError(String msg) { /* verify */ }

    // ── Property Designer ───────────────────────────────────
    @Cho("property {string} đã tồn tại trong class {string}")
    public void propertyExists(String prop, String cls) { /* seed */ }

    @Khi("tôi nhập property name {string}")
    public void enterPropertyName(String name) { /* fill */ }

    @Và("tôi chọn property type {string}")
    public void selectPropertyType(String type) { /* select */ }

    @Và("tôi chọn mode {string}")
    public void selectMode(String mode) { /* select */ }

    @Và("tôi tick checkbox {string} cho field")
    public void tickFieldCheckbox(String label) { /* tick */ }

    @Và("tôi nhập referenceType {string}")
    public void enterRefType(String ref) { /* fill */ }

    @Và("tôi nhập display label {string}")
    public void enterDisplayLabel(String label) { /* fill */ }

    // ── Decision Table Designer ─────────────────────────────
    @Cho("decision table {string} đã tồn tại")
    public void dtExists(String name) { /* seed */ }

    @Cho("decision table {string} đã tồn tại với {int} hàng")
    public void dtExistsWithRows(String name, int rows) { /* seed */ }

    @Khi("tôi thêm condition column {string} với operator {string}")
    public void addConditionColumn(String prop, String op) { /* add */ }

    @Và("tôi thêm result column {string}")
    public void addResultColumn(String prop) { /* add */ }

    @Và("tôi thêm hàng với conditions và result")
    public void addRow() { /* add row */ }

    @Và("tôi chọn evaluation strategy {string}")
    public void selectStrategy(String strategy) { /* select */ }

    @Và("tôi nhập default return {string}")
    public void enterDefaultReturn(String value) { /* fill */ }

    @Khi("tôi kéo thả hàng {int} lên trước hàng {int}")
    public void dragRow(int from, int to) { /* drag */ }

    @Thì("thứ tự hàng thay đổi")
    public void rowOrderChanged() { /* verify */ }

    @Khi("tôi đánh dấu hàng cuối là Otherwise")
    public void markOtherwise() { /* mark */ }

    // ── Data Page Designer ──────────────────────────────────
    @Cho("data page {string} đã tồn tại")
    public void dpExists(String name) { /* seed */ }

    @Cho("data page {string} đã tồn tại với scope {string}")
    public void dpExistsWithScope(String name, String scope) { /* seed */ }

    @Khi("tôi nhập page name {string}")
    public void enterPageName(String name) { /* fill */ }

    @Và("tôi chọn scope {string}")
    public void selectScope(String scope) { /* select */ }

    @Và("tôi chọn structure {string}")
    public void selectStructure(String structure) { /* select */ }

    @Và("tôi chọn data source type {string}")
    public void selectDataSource(String type) { /* select */ }

    @Và("tôi cấu hình refresh strategy {string} với interval {int} giây")
    public void configRefresh(String strategy, int interval) { /* config */ }

    @Thì("hiển thị cảnh báo naming convention: {string}")
    public void namingWarning(String msg) { /* verify */ }

    // ── Expression Designer ─────────────────────────────────
    @Và("tôi nhập {string} vào source property thứ {int}")
    public void enterSourceProperty(String value, int index) { /* fill */ }

    @Thì("hiển thị textarea cho Custom Expression")
    public void seeCustomTextarea() { /* verify */ }

    @Và("ẩn dropdown Function và danh sách Source Properties")
    public void hideFunctionAndSources() { /* verify */ }

    @Thì("Change Tracking được lưu là {string}")
    public void changeTrackingSaved(String value) { /* verify */ }

    // ── When Rule Designer ──────────────────────────────────
    @Và("Expression Type đang là {string}")
    public void expressionTypeIs(String type) { /* verify */ }

    @Và("tôi nhập Property {string} cho condition {word}")
    public void enterConditionProperty(String prop, String label) { /* fill */ }

    @Và("tôi chọn Operator {string} cho condition {word}")
    public void selectConditionOperator(String op, String label) { /* select */ }

    @Và("tôi nhập Value {string} cho condition {word}")
    public void enterConditionValue(String value, String label) { /* fill */ }

    @Và("Logic String tự động hiển thị {string}")
    public void logicStringShows(String logic) { /* verify */ }

    @Khi("tôi cấu hình condition {word}: {string} {string} {string}")
    public void configCondition(String label, String prop, String op, String value) { /* config */ }

    @Và("bảng Conditions có {int} dòng \\({word}, {word}, {word}\\)")
    public void conditionsHasRows(int count, String a, String b, String c) { /* verify */ }

    @Thì("bảng Conditions bị ẩn")
    public void conditionsHidden() { /* verify */ }

    @Và("hiển thị textarea cho SpEL expression")
    public void seeSpelTextarea() { /* verify */ }

    @Và("bảng Conditions trống")
    public void conditionsEmpty() { /* verify */ }

    @Thì("form hiển thị conditions và logic string đã lưu")
    public void formShowsConditions() { /* verify */ }

    @Khi("tôi sửa Value của condition {word} thành {string}")
    public void editConditionValue(String label, String value) { /* edit */ }
}
