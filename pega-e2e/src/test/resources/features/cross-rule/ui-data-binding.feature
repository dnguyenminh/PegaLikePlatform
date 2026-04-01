# language: vi
@cross-rule @ui-data-binding
Tính năng: UI Rules tích hợp với Data Model và Decision
  Section/Harness bind data từ clipboard, DataPage, và dùng When Rule cho visibility.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Section field visibility controlled by When Rule
    Cho đã có When Rule "IsVIPCustomer" với condition ".CustomerTier == 'VIP'"
    Và đã có Section "CustomerForm" với field ".DiscountRate" visible khi "IsVIPCustomer" = true
    Khi tôi render Section "CustomerForm" với data ".CustomerTier=VIP"
    Thì field ".DiscountRate" hiển thị (visible)
    Khi tôi render Section "CustomerForm" với data ".CustomerTier=Standard"
    Thì field ".DiscountRate" ẩn (hidden)

  Tình huống: Section Dropdown sourced từ DataPage
    Cho đã có DataPage "D_LoanTypeList" trả về danh sách loan types
    Và đã có Section "LoanForm" với Dropdown ".LoanType" sourced từ "D_LoanTypeList"
    Khi tôi render Section "LoanForm"
    Thì Dropdown ".LoanType" hiển thị options từ DataPage

  Tình huống: Harness layout với multiple Sections
    Cho đã có Section "CustomerInfo" với fields: .Name, .Email, .Phone
    Và đã có Section "LoanDetails" với fields: .Amount, .Term, .Rate
    Và đã có Harness "PerformHarness" layout THREE_COLUMN với:
      | region | section      |
      | LEFT   | CustomerInfo |
      | CENTER | LoanDetails  |
    Khi tôi render Harness "PerformHarness"
    Thì cả 2 sections đều render trong đúng region

  Tình huống: FlowAction buttons render từ Flow context
    Cho đã có FlowAction "Submit" với style PRIMARY
    Và đã có FlowAction "Reject" với style DANGER
    Và đã có Flow với AssignmentShape có 2 FlowActions
    Khi tôi render assignment view
    Thì hiển thị 2 buttons: "Submit" (primary) và "Reject" (danger)

  Tình huống: Validation Rule fire khi submit form
    Cho đã có Validation Rule "RequiredFields" cho class "Work-Loan":
      | property | rule     | message                    |
      | .Name    | REQUIRED | Tên không được để trống    |
      | .Amount  | RANGE    | Số tiền phải từ 1M đến 10B |
    Khi tôi submit form với ".Name" trống
    Thì validation error hiển thị "Tên không được để trống"
    Và form không được submit
