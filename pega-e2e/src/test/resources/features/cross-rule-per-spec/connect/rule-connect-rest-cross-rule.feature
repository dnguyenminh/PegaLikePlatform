# language: vi
@cross-rule-per-spec @rule-connect-rest
Tính năng: REST Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa REST Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: REST Connector với Auth Profile
    Cho đã có Auth Profile "OAuth2" loại OAUTH2
    Và đã có Connector REST "SecureAPI" với authProfile "OAuth2"
    Khi execute Connector
    Thì tương tác thành công

  Tình huống: REST Connector dùng trong DataPage
    Cho đã có Connector REST "ListAPI"
    Và đã có DataPage "D_List" sourced từ "ListAPI"
    Khi load DataPage
    Thì Connector execute và data cached
