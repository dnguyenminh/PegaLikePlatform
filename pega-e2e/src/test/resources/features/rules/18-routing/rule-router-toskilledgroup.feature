# language: vi
@ui @designer @rule-router-toskilledgroup
Tính năng: Thiết kế Skilled Group Router trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Skilled Group Router cho work routing

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Skilled Group Router Designer và thấy form
    Khi tôi điều hướng đến trang "Skilled Group Router" Designer
    Thì tôi thấy form [data-testid="skilled-router-form"]

  Tình huống: Tạo Skilled Group Router mới và Save
    Cho tôi đang ở "Skilled Group Router" Designer
    Khi tôi điền các trường: requiredSkills, minimumRating, fallbackWorkbasket
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Skilled Group Router" được lưu thành công

  Tình huống: Chỉnh sửa Skilled Group Router đã tồn tại
    Cho đã có "Skilled Group Router" rule trong hệ thống
    Khi tôi mở "Skilled Group Router" rule đó
    Thì form hiển thị dữ liệu đã lưu

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Skilled Group Router" Designer
    Khi tôi để trống [data-testid="required-skills-list"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
