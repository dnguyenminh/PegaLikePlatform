# language: vi
@cross-rule-per-spec @rule-connect-hbase
Tính năng: HBase Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa HBase Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: system gọi "HBase Connector"
    Cho đã có "HBase Connector" rule trong hệ thống
    Khi "hệ thống" sử dụng "HBase Connector"
    Thì tương tác thành công
