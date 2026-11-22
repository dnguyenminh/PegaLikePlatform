# language: vi
@cross-rule-per-spec @rule-access-role
Tính năng: Access Role — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Access Role và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Role Privilege kiểm tra trong Security Pipeline
    Cho đã có Role "Worker" với privilege CanApprove=NONE
    Khi operator với role "Worker" cố approve
    Thì request bị reject
