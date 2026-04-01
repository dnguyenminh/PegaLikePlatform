# language: vi
@cross-rule-per-spec @rule-async-queueprocessor
Tính năng: Queue Processor — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Queue Processor và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Queue Processor tương tác với "Activity"
    Cho đã có "Queue Processor" rule trong hệ thống
    Khi "Queue Processor" tương tác với "Activity"
    Thì tương tác thành công
