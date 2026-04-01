# language: vi
@ui @designer @rule-html-paragraph
Tính năng: Thiết kế Paragraph trong Dev Studio
  Là một System Architect, tôi muốn quản lý Paragraph rules

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Paragraph Designer và thấy form
    Khi tôi điều hướng đến trang "Paragraph" Designer
    Thì tôi thấy form [data-testid="paragraph-designer-form"]

  Tình huống: Tạo Paragraph mới và Save
    Cho tôi đang ở "Paragraph" Designer
    Khi tôi điền các trường: contentHtml, category (LEGAL/MARKETING/SYSTEM)
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Paragraph" được lưu thành công

  Tình huống: Chỉnh sửa Paragraph đã tồn tại
    Cho đã có "Paragraph" rule trong hệ thống
    Khi tôi mở "Paragraph" rule đó
    Thì form hiển thị dữ liệu đã lưu

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Paragraph" Designer
    Khi tôi để trống [data-testid="content-textarea"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
