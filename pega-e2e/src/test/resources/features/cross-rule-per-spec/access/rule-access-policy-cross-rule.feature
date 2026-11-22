# language: vi
@cross-rule-per-spec @rule-access-policy
Tính năng: Access Policy — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Access Policy và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: ABAC Policy dùng When Rule
    Cho đã có When Rule "IsSensitive" condition ".Classification=CONFIDENTIAL"
    Và đã có Access Policy dùng "IsSensitive" với masking
    Khi operator truy cập data CONFIDENTIAL
    Thì property bị mask
