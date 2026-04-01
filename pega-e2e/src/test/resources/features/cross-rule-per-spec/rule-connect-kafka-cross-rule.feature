# language: vi
@cross-rule-per-spec @rule-connect-kafka
Tính năng: Kafka Connector — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Kafka Connector và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Kafka publish khi case resolved
    Cho đã có Connector Kafka "CaseEvents" topic "case-events"
    Và đã có "Trigger" rule trong hệ thống
    Khi "Trigger" gọi "Kafka Connector"
    Khi case resolved
    Thì message published to Kafka
