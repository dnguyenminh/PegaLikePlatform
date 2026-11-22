# language: vi
@cross-rule-per-spec @rule-declare-pages
Tính năng: DataPage — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa DataPage và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: DataPage load từ REST Connector
    Cho đã có Connector REST "CustomerAPI"
    Và đã có DataPage "D_Customers" sourced từ Connector "CustomerAPI"
    Khi load DataPage "D_Customers"
    Thì Connector được gọi và data cached

  Tình huống: DataPage dùng trong Section Dropdown
    Cho đã có DataPage "D_LoanTypes" trả về danh sách
    Và đã có Section với Dropdown sourced từ "D_LoanTypes"
    Khi render Section
    Thì Dropdown hiển thị options từ DataPage

  Tình huống: DataPage cache RELOAD_ONCE
    Cho đã có DataPage "D_Config" với refresh RELOAD_ONCE
    Khi load 3 lần
    Thì source chỉ gọi 1 lần
