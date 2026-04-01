# language: vi
@ui @designer @parse-excel
Tính năng: Thiết kế Parse Excel trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Parse Excel cho data mapping/parsing

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Parse Excel Designer và thấy form
    Khi tôi điều hướng đến trang "Parse Excel" Designer
    Thì tôi thấy form cấu hình mapping

  Tình huống: Tạo Parse Excel mới với field mappings
    Cho tôi đang ở "Parse Excel" Designer
    Khi tôi điền các trường: templateFile, headerRow, columns mapping
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Parse Excel" được lưu thành công

  Tình huống: Chỉnh sửa Parse Excel đã tồn tại
    Cho đã có "Parse Excel" rule trong hệ thống
    Khi tôi mở rule đó và sửa mappings
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi không có mapping nào
    Cho tôi đang ở "Parse Excel" Designer
    Khi tôi không thêm mapping nào
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
