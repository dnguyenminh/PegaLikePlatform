# language: vi
@ui @auth
Tính năng: Xác thực người dùng
  Là một người dùng BPM Platform
  Tôi muốn đăng nhập vào hệ thống
  Để có thể truy cập các tính năng của platform

  Bối cảnh:
    Cho tôi đang ở trang đăng nhập

  Tình huống: Đăng nhập thành công với thông tin hợp lệ
    Khi tôi nhập username "admin"
    Và tôi nhập password "password123"
    Và tôi nhấn nút "Đăng nhập"
    Thì tôi được chuyển đến trang dashboard

  Tình huống: Đăng nhập thất bại với mật khẩu sai
    Khi tôi nhập username "admin"
    Và tôi nhập password "wrong_password"
    Và tôi nhấn nút "Đăng nhập"
    Thì tôi thấy thông báo lỗi đăng nhập

  Tình huống: Không thể truy cập dashboard khi chưa đăng nhập
    Cho tôi chưa đăng nhập
    Khi tôi truy cập trực tiếp đường dẫn "/"
    Thì tôi được chuyển hướng về trang đăng nhập

  Tình huống: Đăng xuất thành công
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Khi tôi nhấn nút đăng xuất
    Thì tôi được chuyển hướng về trang đăng nhập

  Khung tình huống: Đăng nhập với nhiều loại tài khoản
    Khi tôi nhập username "<username>"
    Và tôi nhập password "<password>"
    Và tôi nhấn nút "Đăng nhập"
    Thì kết quả đăng nhập là "<result>"

    Dữ liệu:
      | username | password    | result  |
      | admin    | password123 | success |
      | admin    | wrongpass   | failure |
