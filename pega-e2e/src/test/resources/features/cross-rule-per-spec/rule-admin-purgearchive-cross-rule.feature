# language: vi
@cross-rule-per-spec @rule-admin-purgearchive
Tính năng: Purge Archive — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Purge Archive và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Purge Archive hoạt động trong hệ thống
    Cho đã có "Purge Archive" rule trong hệ thống
    Khi "Purge Archive" được sử dụng
    Thì tương tác thành công
