# language: vi
@cross-rule-per-spec @rule-obj-servicelevelagreement
Tính năng: SLA (Legacy) — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa SLA (Legacy) và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: SLA (Legacy) hoạt động trong hệ thống
    Cho đã có "SLA (Legacy)" rule trong hệ thống
    Khi "SLA (Legacy)" được sử dụng
    Thì tương tác thành công
