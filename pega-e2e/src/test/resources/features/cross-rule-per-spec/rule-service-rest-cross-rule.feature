# language: vi
@cross-rule-per-spec @rule-service-rest
Tính năng: Service REST — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Service REST và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "Service REST"
    Cho đã có "Service REST" rule trong hệ thống
    Khi "Activity" sử dụng "Service REST"
    Thì tương tác thành công
