# language: vi
@cross-rule-per-spec @rule-async-jobscheduler
Tính năng: Job Scheduler — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Job Scheduler và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Job Scheduler tương tác với "Activity"
    Cho đã có "Job Scheduler" rule trong hệ thống
    Khi "Job Scheduler" tương tác với "Activity"
    Thì tương tác thành công
