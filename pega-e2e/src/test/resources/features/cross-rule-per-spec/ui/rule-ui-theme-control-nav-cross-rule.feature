# language: vi
@cross-rule-per-spec @rule-ui-theme-control-nav
Tính năng: UI Theme/Control/Nav — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa UI Theme/Control/Nav và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Navigation dùng When Rule cho visibility
    Cho đã có When Rule "IsManager" và Navigation với condition
    Khi Manager xem sidebar
    Thì nav link hiển thị
    Khi Worker xem sidebar
    Thì nav link ẩn
