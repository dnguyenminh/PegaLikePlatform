# language: vi
@ui @shell
Tính năng: Điều hướng Shell
  Là một người dùng đã đăng nhập
  Tôi muốn điều hướng giữa các modules
  Để có thể truy cập các tính năng khác nhau của platform

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Dashboard hiển thị danh sách modules
    Thì tôi thấy trang dashboard
    Và sidebar hiển thị link "Dashboard"
    Và dashboard hiển thị các module cards

  Tình huống: Sidebar hiển thị navigation items từ manifest
    Thì sidebar hiển thị link "Dashboard"
    Và sidebar hiển thị link "Case Types"
    Và sidebar hiển thị link "Flows"
    Và sidebar hiển thị link "Decision Tables"

  Tình huống: Thu gọn và mở rộng sidebar
    Thì sidebar đang ở trạng thái mở rộng
    Khi tôi nhấn nút thu gọn sidebar
    Thì sidebar đang ở trạng thái thu gọn
    Khi tôi nhấn nút mở rộng sidebar
    Thì sidebar đang ở trạng thái mở rộng

  Tình huống: Điều hướng đến module Cases qua sidebar
    Khi tôi nhấn link "Case Types" trên sidebar
    Thì URL hiện tại chứa "/studio/cases"
    Và tôi thấy tiêu đề "Case Types"

  Tình huống: Điều hướng đến module Workflow qua sidebar
    Khi tôi nhấn link "Flows" trên sidebar
    Thì URL hiện tại chứa "/studio/flows"

  Tình huống: Điều hướng đến module Rules qua sidebar
    Khi tôi nhấn link "Decision Tables" trên sidebar
    Thì URL hiện tại chứa "/studio/decisions"

  Tình huống: Nhấn Dashboard link luôn quay về trang chủ
    Cho tôi đang ở trang cases
    Khi tôi nhấn link "Dashboard" trên sidebar
    Thì tôi thấy trang dashboard
