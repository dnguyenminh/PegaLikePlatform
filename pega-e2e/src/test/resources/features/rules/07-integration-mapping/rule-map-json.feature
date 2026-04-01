# language: vi
@ui @designer @map-json
Tính năng: Thiết kế Map JSON trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Map JSON cho data mapping/parsing

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Map JSON Designer và thấy form
    Khi tôi điều hướng đến trang "Map JSON" Designer
    Thì tôi thấy form cấu hình mapping

  Tình huống: Tạo Map JSON mới với field mappings
    Cho tôi đang ở "Map JSON" Designer
    Khi tôi điền các trường: mappingDirection, mappings list
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Map JSON" được lưu thành công

  Tình huống: Chỉnh sửa Map JSON đã tồn tại
    Cho đã có "Map JSON" rule trong hệ thống
    Khi tôi mở rule đó và sửa mappings
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi không có mapping nào
    Cho tôi đang ở "Map JSON" Designer
    Khi tôi không thêm mapping nào
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
