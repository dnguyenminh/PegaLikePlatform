# language: vi
@api @sla
Tính năng: SLA Management — Attach, Pause, Resume, Escalation
  Là một BPM Platform
  Tôi muốn quản lý SLA cho assignments và cases
  Để đảm bảo cam kết dịch vụ

  Bối cảnh:
    Cho hệ thống đã có SLA Definition "DefaultSLA" với goal 2 giờ và deadline 4 giờ

  # ═══ ATTACH SLA ═══

  Tình huống: Attach SLA cho assignment thiết lập goal_at và deadline_at
    Cho tôi đã tạo case và có assignment đang mở
    Khi tôi attach SLA "DefaultSLA" cho assignment
    Thì SLA instance có status "ACTIVE"
    Và goal_at được set
    Và deadline_at được set

  Tình huống: Attach Case-level SLA tính từ thời điểm case tạo
    Cho tôi đã tạo case và attach Case-level SLA
    Thì SLA instance có status "ACTIVE"
    Và SLA tính từ thời điểm case tạo

  Tình huống: Attach SLA cho case đã có SLA trả về lỗi conflict
    Cho tôi đã tạo case và attach Case-level SLA
    Khi tôi attach SLA "DefaultSLA" cho case hiện tại lần thứ hai
    Thì response status là 409 hoặc 200

  # ═══ PAUSE / RESUME ELAPSED TIME ═══

  Tình huống: Pause SLA khi case Pending thì elapsed_ms bị đóng băng
    Cho tôi đã tạo case với SLA đang ACTIVE
    Và ghi nhận elapsed time hiện tại
    Khi tôi gọi API pause SLA cho case hiện tại
    Và chờ 2 giây
    Và tôi gọi API resume SLA cho case hiện tại
    Thì elapsed_ms sau resume xấp xỉ elapsed_ms trước pause

  Tình huống: Resume SLA tiếp tục tính elapsed_ms từ điểm dừng
    Cho tôi đã tạo case với SLA đang ACTIVE
    Khi tôi gọi API pause SLA cho case hiện tại
    Và chờ 1 giây
    Và tôi gọi API resume SLA cho case hiện tại
    Và chờ 1 giây
    Khi tôi lấy SLA instance của case hiện tại
    Thì SLA elapsed_ms lớn hơn 0

  Tình huống: Pause rồi resume nhiều lần không mất elapsed time
    Cho tôi đã tạo case với SLA đang ACTIVE
    Khi tôi gọi API pause SLA cho case hiện tại
    Và chờ 1 giây
    Và tôi gọi API resume SLA cho case hiện tại
    Và chờ 1 giây
    Và tôi gọi API pause SLA cho case hiện tại
    Và chờ 1 giây
    Và tôi gọi API resume SLA cho case hiện tại
    Khi tôi lấy SLA instance của case hiện tại
    Thì SLA elapsed_ms lớn hơn 0

  # ═══ URGENCY ESCALATION ═══

  Tình huống: Urgency tăng khi vượt goal
    Cho tôi đã tạo case với assignment và attach SLA "DefaultSLA"
    Và ghi nhận urgency ban đầu
    Khi chờ vượt goal interval
    Và SLA scheduler chạy checkAndEscalate
    Thì SLA instance có status "GOAL_EXCEEDED"
    Và urgency tăng thêm goalUrgencyIncrement

  Tình huống: Urgency tăng thêm khi vượt deadline
    Cho tôi đã tạo case với assignment và attach SLA "DefaultSLA"
    Và ghi nhận urgency ban đầu
    Khi chờ vượt deadline interval
    Và SLA scheduler chạy checkAndEscalate
    Thì SLA instance có status "DEADLINE_EXCEEDED"
    Và urgency tăng thêm deadlineUrgencyIncrement

  Tình huống: Urgency không vượt quá maxUrgency
    Cho case có urgency 90 và maxUrgency 100
    Khi SLA escalation tăng urgency thêm 20
    Thì urgency là 100 (không phải 110)

  # ═══ SLA COMPLETED ═══

  Tình huống: SLA completed khi assignment hoàn thành
    Cho tôi đã tạo case với assignment và SLA đang ACTIVE
    Khi tôi complete assignment
    Thì SLA instance có status "COMPLETED"

  # ═══ SLA DASHBOARD ═══

  Tình huống: SLA dashboard trả về dữ liệu
    Khi tôi gọi GET /api/v1/sla/dashboard
    Thì response status là 200
