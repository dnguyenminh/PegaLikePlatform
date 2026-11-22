# language: vi
@cross-rule-per-spec @rule-admin-db-name
Tính năng: Database Name — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Database Name và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Database Name hoạt động trong hệ thống
    Cho đã có "Database Name" rule trong hệ thống
    Khi "Database Name" được sử dụng
    Thì tương tác thành công
