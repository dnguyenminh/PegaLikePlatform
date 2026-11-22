# language: vi
@cross-rule-per-spec @rule-obj-assignment
Tính năng: Assignment — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Assignment và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Assignment routing qua Router
    Cho đã có Router "SkillBased" với required skills
    Và đã có Flow với AssignmentShape dùng Router
    Khi assignment tạo
    Thì Router phân công cho operator phù hợp
