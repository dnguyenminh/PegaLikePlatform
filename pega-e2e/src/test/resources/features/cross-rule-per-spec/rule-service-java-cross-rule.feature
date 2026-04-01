# language: vi
@cross-rule-per-spec @rule-service-java
Tính năng: Service Java — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Service Java và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "Service Java"
    Cho đã có "Service Java" rule trong hệ thống
    Khi "Activity" sử dụng "Service Java"
    Thì tương tác thành công
