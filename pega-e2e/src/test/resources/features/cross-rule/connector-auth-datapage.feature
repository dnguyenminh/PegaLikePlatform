# language: vi
@cross-rule @connector-auth
Tính năng: Connector tích hợp Auth Profile, Activity gọi Connector REST/SQL
  Test các interaction chưa được cover.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi Connector REST với Auth Profile OAuth2
    Cho đã có Auth Profile "OAuth2Profile" loại "OAUTH2" với tokenUrl "https://auth.example.com/token"
    Và đã có Connector REST "SecureAPI" với authProfile "OAuth2Profile"
    Và đã có Activity "CallSecureAPI" với step Connect-REST "SecureAPI"
    Khi tôi execute Activity "CallSecureAPI" cho class "Work-Loan"
    Thì Connector sử dụng Auth Profile để lấy token trước khi gọi API

  Tình huống: Activity gọi Connector SQL với parameter binding
    Cho đã có Connector SQL "LookupDB" với query "SELECT * FROM customers WHERE id = :customerId"
    Và đã có Activity "DBLookup" với step Connect-SQL "LookupDB"
    Khi tôi execute Activity "DBLookup" cho class "Work-Loan" với data:
      | property    | value |
      | .customerId | 12345 |
    Thì SQL query được execute với parameter binding

  Tình huống: DataPage sourced từ Connector REST với caching
    Cho đã có Connector REST "CustomerListAPI" với endpoint "https://api.example.com/customers"
    Và đã có DataPage "D_Customers" sourced từ Connector "CustomerListAPI" scope "REQUESTOR"
    Khi tôi load DataPage "D_Customers"
    Thì DataPage gọi Connector REST để load data

  Tình huống: DataPage sourced từ Activity
    Cho đã có Activity "LoadProductCatalog" cho class "Data-Product"
    Và đã có DataPage "D_Products" sourced từ Activity "LoadProductCatalog"
    Khi tôi load DataPage "D_Products"
    Thì DataPage gọi Activity để load data

  Tình huống: DataPage sourced từ Report Definition
    Cho đã có Report "ActiveCases" cho class "Work-" với filter status="Open"
    Và đã có DataPage "D_ActiveCases" sourced từ Report "ActiveCases"
    Khi tôi load DataPage "D_ActiveCases"
    Thì DataPage gọi Report để load data

  Tình huống: DataPage với post-load DataTransform
    Cho đã có Connector REST "RawDataAPI" với endpoint "https://api.example.com/raw"
    Và đã có DataTransform "EnrichData" cho class "Data-Customer"
    Và đã có DataPage "D_EnrichedCustomer" sourced từ Connector "RawDataAPI" với post-load DT "EnrichData"
    Khi tôi load DataPage "D_EnrichedCustomer"
    Thì Connector load raw data rồi DataTransform enrich
