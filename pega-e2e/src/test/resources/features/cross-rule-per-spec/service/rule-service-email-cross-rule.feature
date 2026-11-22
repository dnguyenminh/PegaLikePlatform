# language: vi
@cross-rule-per-spec @rule-service-email
Tính năng: Service Email — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Service Email và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "Service Email"
    Cho đã có "Service Email" rule trong hệ thống
    Khi "Activity" sử dụng "Service Email"
    Thì tương tác thành công
