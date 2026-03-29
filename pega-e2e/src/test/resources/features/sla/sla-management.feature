# language: vi
@api @sla
Tính năng: SLA Management
  Là một BPM Platform
  Tôi muốn quản lý SLA cho assignments
  Để đảm bảo cam kết dịch vụ

  Bối cảnh:
    Cho hệ thống đã có SLA Definition "DefaultSLA" với goal 2 giờ và deadline 4 giờ

  Tình huống: Attach SLA cho assignment set goal_at và deadline_at
    Cho tôi đã tạo case và có assignment đang mở
    Khi tôi attach SLA "DefaultSLA" cho assignment
    Thì SLA instance có status "ACTIVE"
    Và goal_at được set
    Và deadline_at được set

  # Property 18: SLA Pause/Resume Elapsed Time
  Tình huống: Pause SLA khi case Pending thì elapsed không tăng
    Cho tôi đã tạo case với SLA đang ACTIVE
    Và ghi nhận elapsed time hiện tại
    Khi tôi pause SLA
    Và chờ 2 giây
    Và tôi resume SLA
    Thì elapsed time không tăng trong khoảng pause

  Tình huống: SLA dashboard hiển thị compliance
    Khi tôi gọi GET /api/v1/sla/dashboard
    Thì response status là 200
