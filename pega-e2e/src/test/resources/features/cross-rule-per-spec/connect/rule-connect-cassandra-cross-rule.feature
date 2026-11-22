# language: vi
@cross-rule-per-spec @rule-connect-cassandra
Tính năng: Cassandra Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Cassandra Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: system gọi "Cassandra Connector"
    Cho đã có "Cassandra Connector" rule trong hệ thống
    Khi "hệ thống" sử dụng "Cassandra Connector"
    Thì tương tác thành công
