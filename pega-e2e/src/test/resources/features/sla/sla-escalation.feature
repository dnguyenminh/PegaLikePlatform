# language: vi
@api @sla
Tính năng: SLA Escalation Actions
  Là một BPM Platform
  Tôi muốn SLA tự động escalate khi vượt mốc thời gian
  Để đảm bảo cam kết dịch vụ theo Pega SLA model

  Bối cảnh:
    Cho hệ thống đã có SLA Definition "EscalationSLA" với:
      | mốc             | interval | action                    |
      | goal             | 1 giây   | notify assignee           |
      | deadline         | 2 giây   | reassign to manager       |
      | passed_deadline  | 3 giây   | increase urgency by 20    |

  # Pega KB doc #2701: goal, deadline, passed deadline time intervals
  Tình huống: Vượt Goal trigger notify action và tăng urgency
    Cho tôi đã tạo case với assignment và attach SLA "EscalationSLA"
    Và ghi nhận urgency ban đầu
    Khi chờ vượt goal interval
    Và SLA scheduler chạy checkAndEscalate
    Thì SLA instance có status "GOAL_EXCEEDED"
    Và urgency tăng thêm goalUrgencyIncrement

  Tình huống: Vượt Deadline trigger reassign action
    Cho tôi đã tạo case với assignment và attach SLA "EscalationSLA"
    Khi chờ vượt deadline interval
    Và SLA scheduler chạy checkAndEscalate
    Thì SLA instance có status "DEADLINE_EXCEEDED"
    Và urgency tăng thêm deadlineUrgencyIncrement

  Tình huống: Urgency không vượt quá maxUrgency
    Cho case có urgency 90 và maxUrgency 100
    Khi SLA escalation tăng urgency thêm 20
    Thì urgency là 100 (không phải 110)

  # Pega KB doc #2919: SLA for Stages, Processes, Steps
  Tình huống: Multi-level SLA — Case level
    Cho tôi đã tạo case và attach Case-level SLA
    Thì SLA instance có sla_level "CASE"
    Và SLA tính từ thời điểm case tạo

  Tình huống: Multi-level SLA — Stage level
    Cho case đang ở stage "Thẩm Định"
    Khi tôi attach Stage-level SLA cho stage "Thẩm Định"
    Thì SLA instance có sla_level "STAGE"

  Tình huống: SLA completed khi assignment hoàn thành
    Cho tôi đã tạo case với assignment và SLA đang ACTIVE
    Khi tôi complete assignment
    Thì SLA instance có status "COMPLETED"
