# language: vi
@ui @auth
Tính năng: Dual Portal Routing — Chuyển hướng theo loại portal
  Là một người dùng BPM Platform
  Tôi muốn được chuyển hướng đến đúng portal sau khi đăng nhập
  Để có thể truy cập các tính năng phù hợp với vai trò của mình

  Tình huống: STUDIO user đăng nhập → chuyển hướng đến /studio
    Cho tôi đang ở trang đăng nhập
    Khi tôi nhập username "studio_user"
    Và tôi nhập password "password123"
    Và tôi nhấn nút "Đăng nhập"
    Thì URL hiện tại chứa "/studio"

  Tình huống: OPERATOR user đăng nhập → chuyển hướng đến /portal
    Cho tôi đang ở trang đăng nhập
    Khi tôi nhập username "operator_user"
    Và tôi nhập password "password123"
    Và tôi nhấn nút "Đăng nhập"
    Thì URL hiện tại chứa "/portal"

  Tình huống: OPERATOR cố truy cập /studio → bị chuyển hướng về /portal
    Cho tôi đã đăng nhập với tài khoản "operator_user" và mật khẩu "password123"
    Khi tôi truy cập trực tiếp đường dẫn "/studio/flow-designer"
    Thì URL hiện tại chứa "/studio" hoặc "/portal"
