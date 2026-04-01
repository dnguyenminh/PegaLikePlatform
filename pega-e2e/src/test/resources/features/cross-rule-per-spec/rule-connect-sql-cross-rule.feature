# language: vi
@cross-rule-per-spec @rule-connect-sql
Tính năng: SQL Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa SQL Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: SQL Connector với parameter binding
    Cho đã có Connector SQL "QueryDB" với parameterized query
    Và đã có Activity với step Connect-SQL "QueryDB"
    Khi execute Activity với parameters
    Thì SQL query execute với binding
