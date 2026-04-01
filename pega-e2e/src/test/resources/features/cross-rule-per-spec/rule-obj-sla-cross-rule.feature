# language: vi
@cross-rule-per-spec @rule-obj-sla
Tính năng: SLA — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa SLA và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: SLA escalation gọi "Activity"
    Cho đã có Activity "NotifyManager" cho escalation
    Và đã có SLA "UrgentSLA" với onGoal RunActivity "NotifyManager"
    Khi goal exceeded
    Thì Activity "NotifyManager" execute

  Tình huống: SLA dùng Service Calendar
    Cho đã có Service Calendar "BusinessHours" MON-FRI 8-17
    Và đã có SLA với goal 8 BUSINESS_HOURS
    Khi attach SLA lúc 16:00 Friday
    Thì goal_at = Monday 16:00
