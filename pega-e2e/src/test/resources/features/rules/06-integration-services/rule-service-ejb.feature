# language: vi
@ui @designer @service-ejb
Tính năng: Thiết kế Service EJB trong Dev Studio
  Là một System Architect, tôi muốn quản lý Service EJB

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Service EJB Designer và thấy form
    Khi tôi điều hướng đến trang "Service EJB" Designer
    Thì tôi thấy form cấu hình "Service EJB"

  Tình huống: Tạo Service EJB mới
    Cho tôi đang ở "Service EJB" Designer
    Khi tôi điền các trường: jndiName, interfaceClass, method
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Service EJB" được lưu thành công

  Tình huống: Chỉnh sửa Service EJB đã tồn tại
    Cho đã có "Service EJB" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Service EJB" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
