# language: vi
@ui @designer @map-xml
Tính năng: Thiết kế Map XML trong Dev Studio
  Là một System Architect, tôi muốn cấu hình Map XML cho data mapping/parsing

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Map XML Designer và thấy form
    Khi tôi điều hướng đến trang "Map XML" Designer
    Thì tôi thấy form cấu hình mapping

  Tình huống: Tạo Map XML mới với field mappings
    Cho tôi đang ở "Map XML" Designer
    Khi tôi điền các trường: rootElement, namespace, mappings
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Map XML" được lưu thành công

  Tình huống: Chỉnh sửa Map XML đã tồn tại
    Cho đã có "Map XML" rule trong hệ thống
    Khi tôi mở rule đó và sửa mappings
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi không có mapping nào
    Cho tôi đang ở "Map XML" Designer
    Khi tôi không thêm mapping nào
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
