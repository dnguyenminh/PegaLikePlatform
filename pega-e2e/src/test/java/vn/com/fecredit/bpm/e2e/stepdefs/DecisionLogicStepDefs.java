package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.*;

/**
 * Step definitions for 04-decision-logic features:
 * rule-declare-decisiontable, rule-obj-validate.
 */
public class DecisionLogicStepDefs {

    // ── Decision Table ──────────────────────────────────────
    @Khi("tôi thêm condition column với property {string} và operator {string} vào [data-testid={string}]")
    public void themConditionColumnVaoGrid(String prop, String op, String testId) {}

    @Khi("tôi thêm condition column với property {string} và operator {string}")
    public void themConditionColumn(String prop, String op) {}

    @Khi("tôi chọn evaluation strategy {string} từ dropdown [data-testid={string}]")
    public void chonEvalStrategy(String strategy, String testId) {}

    @Khi("tôi nhập hàng {int}: CreditScore {string}, LoanAmount {string}, RiskLevel {string}")
    public void nhapHangCreditLoanRisk(int row, String credit, String loan, String risk) {}

    @Khi("tôi nhập hàng mới: CreditScore {string}, LoanAmount {string}, RiskLevel {string}")
    public void nhapHangMoiCreditLoanRisk(String credit, String loan, String risk) {}

    @Khi("tôi nhập hàng {int}: Tier {string}, DiscountCode {string}")
    public void nhapHangTierDiscount(int row, String tier, String discount) {}

    @Khi("tôi đánh dấu hàng mới là {string} \\(default)")
    public void danhDauOtherwise(String label) {}

    @Khi("tôi nhập result RiskLevel {string}")
    public void nhapResultRiskLevel(String value) {}

    @Khi("tôi kéo hàng {int} lên vị trí hàng {int} trong [data-testid={string}]")
    public void keoHangLenViTri(int from, int to, String testId) {}

    @Thì("[data-testid={string}] hiển thị {int} hàng dữ liệu")
    public void gridHienThiHang(String testId, int count) {}

    @Thì("[data-testid={string}] hiển thị các hàng hiện có")
    public void gridHienThiCacHang(String testId) {}

    @Thì("hàng {int} hiển thị RiskLevel {string}")
    public void hangHienThiRiskLevel(int row, String value) {}

    // ── Validation Rule ─────────────────────────────────────
    @Thì("form hiển thị tên rule {string}")
    public void formHienThiTenRule(String name) {}

    @Thì("form hiển thị class {string}")
    public void formHienThiClass(String cls) {}

    @Khi("tôi chọn property {string} từ dropdown property picker")
    public void chonPropertyTuPicker(String prop) {}

    @Khi("tôi chọn format {string}")
    public void chonFormat(String format) {}

    @Khi("tôi nhập pattern {string}")
    public void nhapPattern(String pattern) {}

    @Khi("tôi nhập error message {string}")
    public void nhapErrorMessage(String msg) {}

    @Khi("tôi chọn when rule {string} từ dropdown rule picker")
    public void chonWhenRuleTuPicker(String rule) {}

    @Thì("[data-testid={string}] hiển thị dòng {string} với format {string}")
    public void gridHienThiDongVoiFormat(String testId, String prop, String format) {}
}
