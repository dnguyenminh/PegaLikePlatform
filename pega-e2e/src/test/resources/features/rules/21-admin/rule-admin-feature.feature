# language: vi
@ui @designer @admin-feature
Tính năng: Thiết kế Feature Toggle trong Dev Studio
  Là một System Architect, tôi muốn quản lý Feature Toggle

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Feature Toggle Designer và thấy form
    Khi tôi điều hướng đến trang "Feature Toggle" Designer
    Thì tôi thấy form cấu hình "Feature Toggle"

  Tình huống: Tạo Feature Toggle mới
    Cho tôi đang ở "Feature Toggle" Designer
    Khi tôi điền các trường: featureName, enabled, description
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Feature Toggle" được lưu thành công

  Tình huống: Chỉnh sửa Feature Toggle đã tồn tại
    Cho đã có "Feature Toggle" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Feature Toggle" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
