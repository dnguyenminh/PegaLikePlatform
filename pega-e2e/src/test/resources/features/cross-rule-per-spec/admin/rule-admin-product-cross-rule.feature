# language: vi
@cross-rule-per-spec @rule-admin-product
Tính năng: RAP Product — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa RAP Product và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: RAP Product tương tác với "Application"
    Cho đã có "RAP Product" rule trong hệ thống
    Khi "RAP Product" tương tác với "Application"
    Thì tương tác thành công
