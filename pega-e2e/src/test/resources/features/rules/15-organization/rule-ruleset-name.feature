# language: vi
@ui @designer @ruleset-name
Tính năng: Thiết kế Ruleset Name trong Dev Studio
  Là một System Architect, tôi muốn quản lý Ruleset Name

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Ruleset Name Designer và thấy form
    Khi tôi điều hướng đến trang "Ruleset Name" Designer
    Thì tôi thấy form cấu hình "Ruleset Name"

  Tình huống: Tạo Ruleset Name mới
    Cho tôi đang ở "Ruleset Name" Designer
    Khi tôi điền các trường: rulesetType, description
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Ruleset Name" được lưu thành công

  Tình huống: Chỉnh sửa Ruleset Name đã tồn tại
    Cho đã có "Ruleset Name" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Ruleset Name" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
