# language: vi
@ui @designer @parse-delimited
Tính năng: Thiết kế Parse Delimited (CSV) trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Parse Delimited (CSV) cho data mapping/parsing

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Parse Delimited (CSV) Designer và thấy form
    Khi tôi điều hướng đến trang "Parse Delimited (CSV)" Designer
    Thì tôi thấy form cấu hình mapping

  Tình huống: Tạo Parse Delimited (CSV) mới với field mappings
    Cho tôi đang ở "Parse Delimited (CSV)" Designer
    Khi tôi điền các trường: delimiter, fields mapping, hasHeaderRow
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Parse Delimited (CSV)" được lưu thành công

  Tình huống: Chỉnh sửa Parse Delimited (CSV) đã tồn tại
    Cho đã có "Parse Delimited (CSV)" rule trong hệ thống
    Khi tôi mở rule đó và sửa mappings
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi không có mapping nào
    Cho tôi đang ở "Parse Delimited (CSV)" Designer
    Khi tôi không thêm mapping nào
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
