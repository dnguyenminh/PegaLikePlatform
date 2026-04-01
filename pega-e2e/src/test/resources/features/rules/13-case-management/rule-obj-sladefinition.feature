# language: vi
@ui @designer @rule-obj-sladefinition
Tính năng: Thiết kế SLA trong Dev Studio
  Là một System Architect, tôi muốn cấu hình SLA để đảm bảo xử lý đúng hạn

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở SLA Designer và thấy 3 mốc thời gian
    Khi tôi điều hướng đến "/studio/sla-designer/Work-Loan/DefaultSLA"
    Thì tôi thấy form [data-testid="sla-designer-form"]
    Và tôi thấy section Goal với [data-testid="goal-value-input"]
    Và tôi thấy section Deadline với [data-testid="deadline-value-input"]

  Tình huống: Cấu hình Goal 2 giờ và Deadline 8 giờ
    Cho tôi đang ở "SLA" Designer cho "DefaultSLA"
    Khi tôi nhập "2" vào [data-testid="goal-value-input"]
    Và tôi chọn "HOURS" trong [data-testid="goal-unit-select"]
    Và tôi nhập "8" vào [data-testid="deadline-value-input"]
    Và tôi chọn "HOURS" trong [data-testid="deadline-unit-select"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì SLA được lưu với Goal 2 HOURS và Deadline 8 HOURS

  Tình huống: Cấu hình Urgency increments
    Cho tôi đang ở "SLA" Designer cho "DefaultSLA"
    Khi tôi nhập "10" vào [data-testid="urgency-initial-input"]
    Và tôi nhập "10" vào field Goal Urgency Increment
    Và tôi nhập "20" vào field Deadline Urgency Increment
    Và tôi nhấn nút [data-testid="save-button"]
    Thì Urgency được lưu: initial=10, goalIncrement=10, deadlineIncrement=20

  Tình huống: Cấu hình Passed Deadline lặp 3 lần
    Cho tôi đang ở "SLA" Designer cho "EscalationSLA"
    Khi tôi nhập "1" vào [data-testid="passed-deadline-value-input"]
    Và tôi chọn "HOURS" cho Passed Deadline unit
    Và tôi nhập "3" vào field Repeats
    Và tôi nhấn nút [data-testid="save-button"]
    Thì Passed Deadline lặp 3 lần mỗi 1 giờ

  Tình huống: Lỗi validation khi Deadline nhỏ hơn Goal
    Cho tôi đang ở "SLA" Designer cho "InvalidSLA"
    Khi tôi nhập Goal "8" HOURS và Deadline "2" HOURS
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi "Deadline phải lớn hơn Goal"
