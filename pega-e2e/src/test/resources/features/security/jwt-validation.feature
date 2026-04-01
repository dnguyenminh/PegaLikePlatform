# language: vi
@api @security
Tính năng: JWT Token Validation
  Là một BPM Platform
  Tôi muốn validate JWT tokens đầy đủ
  Để đảm bảo authentication chính xác

  # Property 21: JWT phải chứa required claims
  Tình huống: Login thành công trả về JWT với đầy đủ required claims
    Cho operator "admin" có defaultPortal "STUDIO"
    Khi tôi đăng nhập thành công
    Thì JWT token chứa claim "token"
    Và JWT token chứa claim "defaultPortal"

  # Property 21: Token thiếu claim → 401
  Khung tình huống: Token thiếu claim <claim> bị reject
    Khi tôi gọi API với JWT token thiếu claim "<claim>"
    Thì response status là 401 hoặc 403

    Dữ liệu:
      | claim     |
      | sub       |
      | tenantId  |
      | roles     |

  # Property 21: Token hết hạn → 401
  Tình huống: Token hết hạn bị reject
    Khi tôi gọi API với JWT token đã expired
    Thì response status là 401 hoặc 403

  # Không có Authorization header → 401
  Tình huống: Request không có Authorization header bị reject
    Khi tôi gọi API không có Authorization header
    Thì response status là 401 hoặc 403

  # QA-2: Token hợp lệ truy cập API thành công
  Tình huống: Token hợp lệ cho phép truy cập API
    Cho operator "admin" có defaultPortal "STUDIO"
    Khi tôi đăng nhập thành công
    Thì response status là 200

  # QA-2: Token với sai signature bị reject
  Tình huống: Token với signature không hợp lệ bị reject
    Khi tôi gọi API với JWT token có signature sai
    Thì response status là 401 hoặc 403
