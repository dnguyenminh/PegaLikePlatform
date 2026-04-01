# language: vi
@ui @designer @rule-obj-folder
Tính năng: Thiết kế Folder trong Dev Studio
  Là một System Architect, tôi muốn quản lý Folder rules

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Folder Designer và thấy form
    Khi tôi điều hướng đến trang "Folder" Designer
    Thì tôi thấy form [data-testid="folder-designer-form"]

  Tình huống: Tạo Folder mới và Save
    Cho tôi đang ở "Folder" Designer
    Khi tôi điền các trường: folderName, description, caseTypeRefs list
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Folder" được lưu thành công

  Tình huống: Chỉnh sửa Folder đã tồn tại
    Cho đã có "Folder" rule trong hệ thống
    Khi tôi mở "Folder" rule đó
    Thì form hiển thị dữ liệu đã lưu
    Khi tôi sửa thông tin và nhấn [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Folder" Designer
    Khi tôi để trống [data-testid="folder-name-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
