# language: vi
@api @core
Tính năng: Feature Toggle và System Settings
  Là một BPM Platform
  Tôi muốn toggle features và quản lý system settings

  # Feature Toggle
  Tình huống: Feature toggle enabled cho phép truy cập
    Cho feature "AGENTIC_AI" có enabled = true
    Khi tôi gọi API /api/v1/ai/copilot/chat
    Thì response status không phải 503

  Tình huống: Feature toggle disabled chặn truy cập
    Cho feature "AGENTIC_AI" có enabled = false
    Khi tôi gọi API /api/v1/ai/copilot/chat
    Thì response status là 503 với message feature disabled

  # Dynamic System Settings
  Tình huống: Get system setting trả về giá trị
    Cho có system setting purpose "SLA" name "defaultGoalHours" value "24"
    Khi tôi get setting "SLA/defaultGoalHours"
    Thì giá trị là "24"

  Tình huống: Update system setting invalidate cache
    Cho có system setting "SLA/defaultGoalHours" = "24" đang cached
    Khi tôi update setting thành "48"
    Thì get setting trả về "48" (cache invalidated)
