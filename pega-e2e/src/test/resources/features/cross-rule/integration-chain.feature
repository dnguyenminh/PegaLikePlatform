# language: vi
@cross-rule @integration-chain
Tính năng: Integration chain — Connector → Mapping → DataPage → Activity
  Chuỗi tích hợp từ external system vào case processing.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: REST Connector → Parse JSON → DataPage → Activity sử dụng data
    Cho đã có Connector "GetCustomerAPI" loại REST
    Và đã có Parse JSON mapping "CustomerMapping" map response vào clipboard
    Và đã có DataPage "D_Customer" sourced từ Connector "GetCustomerAPI" với mapping "CustomerMapping"
    Và đã có Activity "ProcessCustomer" gọi DataPage "D_Customer" rồi set properties
    Khi tôi execute Activity "ProcessCustomer"
    Thì DataPage load data từ Connector
    Và Mapping parse response vào clipboard
    Và Activity hoàn thành với data đã enriched

  Tình huống: SQL Connector → DataTransform → Case data update
    Cho đã có Connector "QueryLoanDB" loại SQL
    Và đã có DataTransform "MapDBResult" map kết quả SQL vào case data
    Và đã có Activity "SyncFromDB" gọi SQL Connector rồi apply DataTransform
    Khi tôi execute Activity "SyncFromDB" cho case
    Thì SQL query được execute
    Và DataTransform map kết quả vào case data

  Tình huống: Kafka Connector publish event khi case resolved
    Cho đã có Connector "PublishCaseEvent" loại Kafka với topic "case-events"
    Và đã có Declare Trigger "OnCaseResolved" fire Activity gọi Kafka Connector
    Khi case được resolve
    Thì Kafka message được publish (hoặc connector error logged)

  Tình huống: Correspondence sử dụng DataTransform để prepare variables
    Cho đã có DataTransform "PrepareEmailVars" cho class "Work-Loan" với actions:
      | type | target          | source                          |
      | SET  | .EmailSubject   | Đơn vay + .CaseId + đã duyệt   |
      | SET  | .EmailRecipient | .Customer.Email                 |
    Và đã có Correspondence "ApprovalEmail" sử dụng variables từ DataTransform
    Khi tôi send Correspondence "ApprovalEmail" cho case
    Thì DataTransform "PrepareEmailVars" execute trước
    Và email được gửi với subject và recipient đã resolve

  Tình huống: SLA escalation → Activity → Notification chain
    Cho đã có SLA "EscalationSLA" với escalation actions:
      | milestone | action                          |
      | goal      | RunActivity=NotifyManager       |
      | deadline  | RunActivity=ReassignToSupervisor |
    Và đã có Activity "NotifyManager" gọi Correspondence "ManagerAlert"
    Và đã có Activity "ReassignToSupervisor" thay đổi assignment routing
    Khi SLA goal exceeded
    Thì Activity "NotifyManager" execute
    Và Correspondence "ManagerAlert" được gửi
