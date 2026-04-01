# language: vi
@cross-rule @activity-integration
Tính năng: Activity gọi các Rule Types khác
  Activity là rule type cơ bản nhất cho xử lý tuần tự.
  Nó có thể gọi Activity khác, DataTransform, Connector, When Rule.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi Activity khác (Call step)
    Cho đã có Activity "CalculateInterest" cho class "Work-Loan" với steps:
      | stepNumber | method       | target              |
      | 1          | Property-Set | .InterestRate=0.05  |
    Và đã có Activity "ProcessLoan" cho class "Work-Loan" với steps:
      | stepNumber | method | target             |
      | 1          | Call   | CalculateInterest  |
      | 2          | Property-Set | .Status=Processed |
    Khi tôi execute Activity "ProcessLoan" cho class "Work-Loan"
    Thì kết quả thành công
    Và property ".InterestRate" có giá trị "0.05"
    Và property ".Status" có giá trị "Processed"

  Tình huống: Activity gọi DataTransform (Apply-DataTransform step)
    Cho đã có DataTransform "SetDefaults" cho class "Work-Loan" với actions:
      | type | target        | source     |
      | SET  | .Currency     | VND        |
      | SET  | .Country      | Vietnam    |
    Và đã có Activity "InitLoan" cho class "Work-Loan" với steps:
      | stepNumber | method              | target       |
      | 1          | Apply-DataTransform | SetDefaults  |
    Khi tôi execute Activity "InitLoan" cho class "Work-Loan"
    Thì kết quả thành công
    Và property ".Currency" có giá trị "VND"

  Tình huống: Activity gọi REST Connector (Connect-REST step)
    Cho đã có Connector "GetCustomerAPI" loại REST với endpoint "https://api.example.com/customers"
    Và đã có Activity "FetchCustomer" cho class "Work-Loan" với steps:
      | stepNumber | method       | target          |
      | 1          | Connect-REST | GetCustomerAPI  |
    Khi tôi execute Activity "FetchCustomer" cho class "Work-Loan"
    Thì Activity hoàn thành (success hoặc connector error)

  Tình huống: Activity gọi When Rule để branch (Branch step)
    Cho đã có When Rule "IsHighValue" cho class "Work-Loan" với condition ".Amount > 1000000"
    Và đã có Activity "RouteByValue" cho class "Work-Loan" với steps:
      | stepNumber | method | target      |
      | 1          | Branch | IsHighValue |
    Khi tôi execute Activity "RouteByValue" cho class "Work-Loan" với data:
      | property | value   |
      | .Amount  | 5000000 |
    Thì kết quả thành công

  Tình huống: Activity gọi SQL Connector
    Cho đã có Connector "QueryCustomerDB" loại SQL với query "SELECT * FROM customers WHERE id = :id"
    Và đã có Activity "LookupCustomer" cho class "Work-Loan" với steps:
      | stepNumber | method      | target           |
      | 1          | Connect-SQL | QueryCustomerDB  |
    Khi tôi execute Activity "LookupCustomer" cho class "Work-Loan"
    Thì Activity hoàn thành (success hoặc connector error)
