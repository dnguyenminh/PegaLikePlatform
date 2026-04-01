# language: vi
@ui @designer @map-structured
Tính năng: Thiết kế Map Structured trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Map Structured cho data mapping/parsing

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Map Structured Designer và thấy form
    Khi tôi điều hướng đến trang "Map Structured" Designer
    Thì tôi thấy form cấu hình mapping

  Tình huống: Tạo Map Structured mới với field mappings
    Cho tôi đang ở "Map Structured" Designer
    Khi tôi điền các trường: recordFormat, recordLength, fields
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Map Structured" được lưu thành công

  Tình huống: Chỉnh sửa Map Structured đã tồn tại
    Cho đã có "Map Structured" rule trong hệ thống
    Khi tôi mở rule đó và sửa mappings
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi không có mapping nào
    Cho tôi đang ở "Map Structured" Designer
    Khi tôi không thêm mapping nào
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
