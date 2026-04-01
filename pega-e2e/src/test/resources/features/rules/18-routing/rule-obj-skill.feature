# language: vi
@ui @designer @rule-obj-skill
Tính năng: Thiết kế Skill trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Skill cho work routing

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Skill Designer và thấy form
    Khi tôi điều hướng đến trang "Skill" Designer
    Thì tôi thấy form [data-testid="skill-designer-form"]

  Tình huống: Tạo Skill mới và Save
    Cho tôi đang ở "Skill" Designer
    Khi tôi điền các trường: skillName, ratingScaleMin, ratingScaleMax
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Skill" được lưu thành công

  Tình huống: Chỉnh sửa Skill đã tồn tại
    Cho đã có "Skill" rule trong hệ thống
    Khi tôi mở "Skill" rule đó
    Thì form hiển thị dữ liệu đã lưu

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Skill" Designer
    Khi tôi để trống [data-testid="skill-name-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
