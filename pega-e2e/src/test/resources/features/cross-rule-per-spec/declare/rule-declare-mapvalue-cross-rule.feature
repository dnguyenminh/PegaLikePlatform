# language: vi
@cross-rule-per-spec @rule-declare-mapvalue
Tính năng: MapValue — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa MapValue và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: MapValue lookup trong Activity
    Cho đã có MapValue "CountryCode" với VN→Vietnam
    Và đã có Activity sử dụng MapValue "CountryCode"
    Khi lookup key "VN"
    Thì trả về "Vietnam"
