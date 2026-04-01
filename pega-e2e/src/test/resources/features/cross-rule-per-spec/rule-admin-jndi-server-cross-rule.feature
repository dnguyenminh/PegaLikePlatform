# language: vi
@cross-rule-per-spec @rule-admin-jndi-server
Tính năng: JNDI Server — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa JNDI Server và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: JNDI Server hoạt động trong hệ thống
    Cho đã có "JNDI Server" rule trong hệ thống
    Khi "JNDI Server" được sử dụng
    Thì tương tác thành công
