# language: vi
@api @security
Tính năng: JWT Token Validation
  Là một BPM Platform
  Tôi muốn validate JWT tokens đầy đủ
  Để đảm bảo authentication chính xác

  # Property 21: JWT Token Required Claims
  Tình huống: Token thiếu required claims bị reject
    Khi tôi gọi API với JWT token thiếu claim "tenantId"
    Thì response status là 401

  Tình huống: Token hết hạn bị reject
    Khi tôi gọi API với JWT token đã expired
    Thì response status là 401
