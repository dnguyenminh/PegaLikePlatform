# language: vi
@ui @designer @ruleset-version
Tính năng: Thiết kế Ruleset Version trong Dev Studio
  Là một System Architect, tôi muốn quản lý Ruleset Version

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Ruleset Version Designer và thấy form
    Khi tôi điều hướng đến trang "Ruleset Version" Designer
    Thì tôi thấy form cấu hình "Ruleset Version"

  Tình huống: Tạo Ruleset Version mới
    Cho tôi đang ở "Ruleset Version" Designer
    Khi tôi điền các trường: rulesetName, version, isLocked
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Ruleset Version" được lưu thành công

  Tình huống: Chỉnh sửa Ruleset Version đã tồn tại
    Cho đã có "Ruleset Version" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Ruleset Version" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
