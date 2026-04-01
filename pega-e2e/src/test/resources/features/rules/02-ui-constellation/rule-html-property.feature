# language: vi
@ui @designer @html-property
Tính năng: Thiết kế HTML Property (Control) trong Dev Studio
  Là một System Architect, tôi muốn quản lý HTML Property (Control)

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở HTML Property (Control) Designer và thấy form
    Khi tôi điều hướng đến trang "HTML Property (Control)" Designer
    Thì tôi thấy form cấu hình "HTML Property (Control)"

  Tình huống: Tạo HTML Property (Control) mới
    Cho tôi đang ở "HTML Property (Control)" Designer
    Khi tôi điền các trường: controlType, componentName, props
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "HTML Property (Control)" được lưu thành công

  Tình huống: Chỉnh sửa HTML Property (Control) đã tồn tại
    Cho đã có "HTML Property (Control)" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "HTML Property (Control)" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
