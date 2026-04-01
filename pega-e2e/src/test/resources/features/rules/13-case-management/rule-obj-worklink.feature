# language: vi
@ui @designer @rule-obj-worklink
Tính năng: Thiết kế Work Link trong Dev Studio
  Là một System Architect, tôi muốn quản lý Work Link rules

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Work Link Designer và thấy form
    Khi tôi điều hướng đến trang "Work Link" Designer
    Thì tôi thấy form [data-testid="worklink-designer-form"]

  Tình huống: Tạo Work Link mới và Save
    Cho tôi đang ở "Work Link" Designer
    Khi tôi điền các trường: linkType, sourceCaseType, targetCaseType
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Work Link" được lưu thành công

  Tình huống: Chỉnh sửa Work Link đã tồn tại
    Cho đã có "Work Link" rule trong hệ thống
    Khi tôi mở "Work Link" rule đó
    Thì form hiển thị dữ liệu đã lưu
    Khi tôi sửa thông tin và nhấn [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Work Link" Designer
    Khi tôi để trống [data-testid="link-type-select"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
