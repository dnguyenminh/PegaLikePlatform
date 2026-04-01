# language: vi
@cross-rule-per-spec @rule-admin-service-package
Tính năng: Service Package — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Service Package và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Service Package hoạt động trong hệ thống
    Cho đã có "Service Package" rule trong hệ thống
    Khi "Service Package" được sử dụng
    Thì tương tác thành công
