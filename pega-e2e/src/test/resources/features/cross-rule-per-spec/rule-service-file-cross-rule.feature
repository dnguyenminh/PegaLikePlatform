# language: vi
@cross-rule-per-spec @rule-service-file
Tính năng: Service File — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Service File và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "Service File"
    Cho đã có "Service File" rule trong hệ thống
    Khi "Activity" sử dụng "Service File"
    Thì tương tác thành công
