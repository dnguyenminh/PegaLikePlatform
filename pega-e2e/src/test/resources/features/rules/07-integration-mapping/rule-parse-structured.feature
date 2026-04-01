# language: vi
@ui @designer @parse-structured
Tính năng: Thiết kế Parse Structured trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Parse Structured cho data mapping/parsing

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Parse Structured Designer và thấy form
    Khi tôi điều hướng đến trang "Parse Structured" Designer
    Thì tôi thấy form cấu hình mapping

  Tình huống: Tạo Parse Structured mới với field mappings
    Cho tôi đang ở "Parse Structured" Designer
    Khi tôi điền các trường: recordFormat, recordLength, fields
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Parse Structured" được lưu thành công

  Tình huống: Chỉnh sửa Parse Structured đã tồn tại
    Cho đã có "Parse Structured" rule trong hệ thống
    Khi tôi mở rule đó và sửa mappings
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi không có mapping nào
    Cho tôi đang ở "Parse Structured" Designer
    Khi tôi không thêm mapping nào
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
