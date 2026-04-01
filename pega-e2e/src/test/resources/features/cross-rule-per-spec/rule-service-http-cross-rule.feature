# language: vi
@cross-rule-per-spec @rule-service-http
Tính năng: Service HTTP — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Service HTTP và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "Service HTTP"
    Cho đã có "Service HTTP" rule trong hệ thống
    Khi "Activity" sử dụng "Service HTTP"
    Thì tương tác thành công
