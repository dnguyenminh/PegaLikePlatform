# language: vi
@cross-rule-per-spec @rule-connect-http
Tính năng: HTTP Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa HTTP Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: system gọi "HTTP Connector"
    Cho đã có "HTTP Connector" rule trong hệ thống
    Khi "hệ thống" sử dụng "HTTP Connector"
    Thì tương tác thành công
