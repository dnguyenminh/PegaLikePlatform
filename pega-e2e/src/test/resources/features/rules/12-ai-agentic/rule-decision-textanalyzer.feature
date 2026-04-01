# language: vi
@ui @designer @decision
Tính năng: Thiết kế Text Analyzer trong Dev Studio
  Là một System Architect, tôi muốn quản lý Text Analyzer

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Text Analyzer Designer và thấy form
    Khi tôi điều hướng đến trang "Text Analyzer" Designer
    Thì tôi thấy form cấu hình "Text Analyzer"

  Tình huống: Tạo Text Analyzer mới
    Khi tôi điền các trường: topics, sentiment, entities
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Text Analyzer" được lưu thành công

  Tình huống: Chỉnh sửa Text Analyzer đã tồn tại
    Cho đã có "Text Analyzer" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên
