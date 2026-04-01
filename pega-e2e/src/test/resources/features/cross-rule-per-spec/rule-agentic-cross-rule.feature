# language: vi
@cross-rule-per-spec @rule-agentic
Tính năng: Agentic AI — Cross-Rule Integration Tests
  Kiểm tra tương tác giữa Agentic AI và các rule types khác.

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Agent gọi Activity và DataPage làm tools
    Cho đã có Agent "Summarizer" với tools Activity và DataPage
    Khi agent xử lý case
    Thì agent gọi DataPage load context rồi Activity xử lý

  Tình huống: Blueprint sinh CaseType
    Khi gọi GenAI Blueprint với mô tả nghiệp vụ
    Thì Blueprint sinh CaseType với stages và data model
