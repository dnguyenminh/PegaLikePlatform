# language: vi
@ui @designer @db-table
Tính năng: Quản lý DB Table trong Admin Console
  Là một Admin, tôi muốn quản lý DB Table

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Xem danh sách DB Table
    Khi tôi điều hướng đến trang DB Table Manager
    Thì tôi thấy danh sách DB Table

  Tình huống: Tạo DB Table mới
    Cho tôi đang ở "DB Table" Designer
    Khi tôi nhấn nút Create
    Và tôi điền các trường: tableName, columns, indexes
    Và tôi nhấn nút [data-testid="save-button"]
    Thì DB Table được tạo thành công

  Tình huống: Lỗi validation
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
