# language: vi
@cross-rule-per-spec @rule-service-mq
Tính năng: Service MQ — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Service MQ và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "Service MQ"
    Cho đã có "Service MQ" rule trong hệ thống
    Khi "Activity" sử dụng "Service MQ"
    Thì tương tác thành công
