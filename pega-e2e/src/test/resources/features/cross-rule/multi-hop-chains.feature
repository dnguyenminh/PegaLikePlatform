# language: vi
@cross-rule @multi-hop-chains
Tính năng: Multi-hop chains — chuỗi 4-6 rule types phối hợp end-to-end

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Flow → Activity → Connector → Mapping → DataPage → Section render
    Cho đã có Connector REST "CustomerAPI" với response JSON
    Và đã có Parse JSON mapping "CustomerMap" map response vào clipboard
    Và đã có DataPage "D_Customer" sourced từ Connector "CustomerAPI" với mapping "CustomerMap"
    Và đã có Activity "LoadAndProcess" gọi DataPage "D_Customer" rồi set ".Processed=true"
    Và đã có Section "CustomerView" với field ".Customer.Name" sourced từ DataPage
    Và đã có Flow "FullChainFlow" với UtilityShape → Activity "LoadAndProcess"
    Khi tôi start Flow "FullChainFlow" cho case
    Thì chuỗi thực thi: Flow → Activity → DataPage → Connector → Mapping
    Và Section có thể render data đã load

  Tình huống: CaseType → Flow → Decision → Strategy → AdaptiveModel scoring
    Cho đã có Adaptive Model "ChurnModel" với predictors ".Tenure, .Spend"
    Và đã có Strategy "RetentionNBA" với Score component dùng "ChurnModel"
    Và đã có Flow "NBAFlow" với DecisionShape evaluate Strategy "RetentionNBA"
    Và đã có CaseType "RetentionCase" với Process dùng Flow "NBAFlow"
    Khi tôi tạo case loại "RetentionCase"
    Thì chuỗi: CaseType → Flow → DecisionShape → Strategy → AdaptiveModel

  Tình huống: Trigger → Activity → Connector → Kafka publish event
    Cho đã có Connector Kafka "CaseEventTopic" với topic "case-events"
    Và đã có Activity "PublishEvent" với step Connect-Kafka "CaseEventTopic"
    Và đã có Declare Trigger "OnCaseResolve" event SAVE timing AFTER action RunActivity "PublishEvent"
    Khi case được resolve và save
    Thì chuỗi: Trigger → Activity → Kafka Connector → message published

  Tình huống: Section → DataPage → Connector → Auth Profile → Token refresh
    Cho đã có Auth Profile "OAuth2" với token đã expired
    Và đã có Connector REST "SecureAPI" với authProfile "OAuth2"
    Và đã có DataPage "D_SecureData" sourced từ Connector "SecureAPI"
    Và đã có Section "SecureForm" với Dropdown sourced từ "D_SecureData"
    Khi Section "SecureForm" render
    Thì chuỗi: Section → DataPage → Connector → Auth (token refresh) → API call

  Tình huống: FlowAction → DT(pre) → Validate → When → DT(post) pipeline
    Cho đã có When Rule "IsComplete" với condition ".AllFieldsFilled == true"
    Và đã có Validation Rule "CheckComplete" sử dụng When Rule "IsComplete"
    Và đã có DataTransform "PreProcess" set ".AllFieldsFilled=true"
    Và đã có DataTransform "PostProcess" set ".SubmittedAt=now()"
    Và đã có FlowAction "Submit" với pre=PreProcess, validate=CheckComplete, post=PostProcess
    Khi operator submit assignment với FlowAction "Submit"
    Thì chuỗi: DT(pre) → Validation → When Rule → DT(post) → Flow advance
