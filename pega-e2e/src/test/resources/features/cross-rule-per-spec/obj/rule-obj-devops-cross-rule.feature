# language: vi
@cross-rule-per-spec @rule-obj-devops
Tính năng: DevOps — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa DevOps và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Ruleset LOCKED chặn write
    Cho đã có Ruleset "App" status LOCKED
    Khi tạo rule trong Ruleset đó
    Thì bị reject 409

  Tình huống: Guardrail scan khi import RAP
    Cho đã có RAP package với violations
    Khi import
    Thì Guardrail phát hiện và cảnh báo
