# language: vi
@api @data
Tính năng: Clipboard Operations
  Là một BPM Platform
  Tôi muốn thao tác dữ liệu trên Clipboard
  Để quản lý runtime data theo Pega Clipboard model

  Tình huống: Get/Set property bằng dot-notation
    Cho clipboard có page "pyWorkPage" với class "Work-Loan"
    Khi tôi set property ".Customer.Name" = "Nguyen Van A"
    Thì get property ".Customer.Name" trả về "Nguyen Van A"

  Tình huống: PageList operations — add và get by index
    Cho clipboard có PageList ".Documents"
    Khi tôi append item vào ".Documents"
    Thì ".Documents(1)" trả về item vừa thêm

  Tình huống: PageGroup operations — put và get by key
    Cho clipboard có PageGroup ".Approvers"
    Khi tôi put page với key "manager1" vào ".Approvers"
    Thì ".Approvers(manager1)" trả về page đúng

  Tình huống: MergePage với strategy DEEP_MERGE
    Cho source page có property A=1, B=2
    Và target page có property B=3, C=4
    Khi tôi mergePage source vào target với strategy DEEP_MERGE
    Thì target có A=1, B=2, C=4

  Tình huống: Type-safe getters
    Cho property ".LoanAmount" có giá trị "500000000"
    Khi tôi gọi "getDecimal" với property ".LoanAmount"
    Thì kết quả là BigDecimal 500000000

  Tình huống: Circular reference detection
    Cho page A reference page B và page B reference page A
    Khi tôi serialize clipboard
    Thì hệ thống detect circular reference và không bị infinite loop
