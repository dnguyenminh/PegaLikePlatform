# language: vi
@cross-rule-per-spec @rule-connect-file
Tính năng: File Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa File Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: File Connector tương tác với "Mapping"
    Cho đã có "File Connector" rule trong hệ thống
    Khi "File Connector" tương tác với "Mapping"
    Thì tương tác thành công
