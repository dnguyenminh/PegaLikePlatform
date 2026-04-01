# language: vi
@cross-rule-per-spec @rule-service-soap
Tính năng: Service SOAP — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Service SOAP và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi "Service SOAP"
    Cho đã có "Service SOAP" rule trong hệ thống
    Khi "Activity" sử dụng "Service SOAP"
    Thì tương tác thành công
