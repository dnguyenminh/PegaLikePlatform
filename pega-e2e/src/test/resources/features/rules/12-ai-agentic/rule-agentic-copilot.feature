# language: vi
@ui @designer @agentic-copilot
Tính năng: Thiết kế Agentic Copilot trong Dev Studio
  Là một System Architect, tôi muốn quản lý Agentic Copilot

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Agentic Copilot Designer và thấy form
    Khi tôi điều hướng đến trang "Agentic Copilot" Designer
    Thì tôi thấy form cấu hình "Agentic Copilot"

  Tình huống: Tạo Agentic Copilot mới
    Cho tôi đang ở "Agentic Copilot" Designer
    Khi tôi điền các trường: agentPersona, systemPrompt, tools list
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Agentic Copilot" được lưu thành công

  Tình huống: Chỉnh sửa Agentic Copilot đã tồn tại
    Cho đã có "Agentic Copilot" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Agentic Copilot" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
