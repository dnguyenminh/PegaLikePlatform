# language: vi
@cross-rule-per-spec @rule-service-jms
Tính năng: Service JMS — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Service JMS và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "Service JMS"
    Cho đã có "Service JMS" rule trong hệ thống
    Khi "Activity" sử dụng "Service JMS"
    Thì tương tác thành công
