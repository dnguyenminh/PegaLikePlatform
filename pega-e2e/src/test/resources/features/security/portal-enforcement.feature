# language: vi
@api @security
Tính năng: Portal URL Enforcement
  Là một BPM Platform với Dual Portal
  Tôi muốn enforce portal access theo defaultPortal của user
  Để ngăn chặn truy cập trái phép giữa portals

  # Property 19: Portal URL Namespace Enforcement
  Tình huống: OPERATOR user truy cập studio bị reject
    Cho operator "caseWorker01" có defaultPortal "OPERATOR"
    Khi operator "caseWorker01" gọi GET /studio/rules
    Thì response status là 403

  Tình huống: STUDIO user truy cập portal bị reject
    Cho operator "developer01" có defaultPortal "STUDIO"
    Khi operator "developer01" gọi GET /portal/worklist
    Thì response status là 403
