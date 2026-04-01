# language: vi
@cross-rule-per-spec @rule-obj-folder
Tính năng: Folder — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Folder và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Folder tương tác với "CaseType"
    Cho đã có "Folder" rule trong hệ thống
    Khi "Folder" tương tác với "CaseType"
    Thì tương tác thành công
