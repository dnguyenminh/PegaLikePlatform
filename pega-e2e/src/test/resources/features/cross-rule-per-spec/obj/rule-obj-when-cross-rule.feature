# language: vi
@cross-rule-per-spec @rule-obj-when
Tính năng: When Rule — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa When Rule và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: When Rule dùng trong Flow DecisionShape
    Cho đã có When Rule "IsEligible" cho class "Work-Loan"
    Và đã có Flow với DecisionShape sử dụng "IsEligible"
    Khi Flow evaluate DecisionShape
    Thì When Rule trả về boolean và chọn nhánh

  Tình huống: When Rule dùng trong Section visibility
    Cho đã có When Rule "IsVIP" cho class "Work-Loan"
    Và đã có Section với field visible khi "IsVIP"=true
    Khi render Section với data VIP
    Thì field hiển thị

  Tình huống: When Rule dùng trong Validation
    Cho đã có When Rule "HasValidEmail" cho class "Work-Loan"
    Và đã có Validation Rule sử dụng "HasValidEmail"
    Khi validate data với email không hợp lệ
    Thì validation thất bại
