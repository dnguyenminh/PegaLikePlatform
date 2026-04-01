# language: vi
@api @security
Tính năng: Portal URL Enforcement
  Là một BPM Platform với Dual Portal
  Tôi muốn enforce portal access theo defaultPortal của user
  Để ngăn chặn truy cập trái phép giữa portals

  # Property 19: OPERATOR user truy cập /studio/** → 403
  Tình huống: OPERATOR user truy cập studio endpoint bị 403
    Cho operator "operator001" có defaultPortal "OPERATOR"
    Khi operator "operator001" gọi API đến "/studio/rules"
    Thì response status là 403

  # Property 19: STUDIO user truy cập /portal/** → 403
  Tình huống: STUDIO user truy cập portal endpoint bị 403
    Cho operator "admin" có defaultPortal "STUDIO"
    Khi operator "admin" gọi API đến "/portal/worklist"
    Thì response status là 403
