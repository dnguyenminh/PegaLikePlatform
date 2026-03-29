# language: vi
@api @agentic
Tính năng: Agentic AI — Blueprint và Copilot
  Là một BPM Platform
  Tôi muốn dùng AI để sinh Case Type và hỗ trợ xử lý case

  # GenAI Blueprint
  Tình huống: Generate Blueprint từ mô tả nghiệp vụ
    Khi tôi gọi POST /api/v1/ai/blueprint với description "Quy trình vay cá nhân gồm thu thập hồ sơ, thẩm định, giải ngân"
    Thì response chứa suggestedCaseTypeName
    Và response chứa stages list (ít nhất 3 stages)
    Và response chứa dataFields list
    Và response chứa confidenceScore > 0

  Tình huống: Blueprint chứa assumptions
    Khi tôi generate blueprint
    Thì response chứa assumptions list giải thích các giả định AI đã đưa ra

  # Copilot Chat
  Tình huống: Copilot chat trả về response và suggested actions
    Cho tôi đang xem case "C-10001"
    Khi tôi gọi POST /api/v1/ai/copilot/chat với message "Tóm tắt case này"
    Thì response chứa message (text response)
    Và response có thể chứa suggestedActions

  Tình huống: Copilot conversation history
    Cho tôi đã chat 2 messages trong session "sess-001"
    Khi tôi lấy history cho session "sess-001"
    Thì history chứa 2 messages với đúng thứ tự
