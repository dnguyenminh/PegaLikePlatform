# language: vi
@cross-rule-per-spec @rule-service-ejb
Tính năng: Service EJB — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Service EJB và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "Service EJB"
    Cho đã có "Service EJB" rule trong hệ thống
    Khi "Activity" sử dụng "Service EJB"
    Thì tương tác thành công
