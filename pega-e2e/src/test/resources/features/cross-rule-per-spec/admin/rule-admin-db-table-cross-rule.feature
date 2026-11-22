# language: vi
@cross-rule-per-spec @rule-admin-db-table
Tính năng: DB Table Mapping — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa DB Table Mapping và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: DB Table Mapping tương tác với "Property"
    Cho đã có "DB Table Mapping" rule trong hệ thống
    Khi "DB Table Mapping" tương tác với "Property"
    Thì tương tác thành công
