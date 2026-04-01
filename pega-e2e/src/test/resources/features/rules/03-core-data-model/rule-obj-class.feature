# language: vi
@ui @designer @rule-obj-class
Tính năng: Tạo và quản lý Class trong Dev Studio
  Là một System Architect trên BPM Platform
  Tôi muốn tạo và chỉnh sửa Class qua Dev Studio
  Để định nghĩa cấu trúc dữ liệu cho ứng dụng

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Tạo Class mới thành công
    Khi tôi điều hướng đến Class Inventory "/studio/class-inventory"
    Và tôi nhấn nút "New Class"
    Và tôi nhập tên class "Customer" vào [data-testid="class-name-input"]
    Và tôi chọn loại class "Data" từ dropdown [data-testid="class-type-select"]
    Và tôi nhập class cha "MyApp-Data" vào [data-testid="inherits-from-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Class đã được tạo thành công"
    Và class "Customer" xuất hiện trong Class Inventory
    Và class có namespace "MyApp-Data-Customer"

  Tình huống: Mở class hiện có và chỉnh sửa mô tả
    Cho class "MyApp-Data-Address" đã tồn tại trong hệ thống
    Khi tôi điều hướng đến "/studio/class-inventory/MyApp-Data/Address"
    Thì tôi thấy trang Class Designer với tên "Address"
    Khi tôi nhập mô tả "Thông tin địa chỉ khách hàng" vào ô description
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Class đã được cập nhật thành công"
    Và version của class tăng lên 1

  Tình huống: Lỗi validation khi inheritsFrom không hợp lệ
    Khi tôi điều hướng đến Class Inventory "/studio/class-inventory"
    Và tôi nhấn nút "New Class"
    Và tôi nhập tên class "InvalidChild" vào [data-testid="class-name-input"]
    Và tôi chọn loại class "Data" từ dropdown [data-testid="class-type-select"]
    Và tôi nhập class cha "NonExistent-Parent-Class" vào [data-testid="inherits-from-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lỗi "Class cha không tồn tại" trên ô [data-testid="inherits-from-input"]
    Và class "InvalidChild" không được tạo

  Tình huống: Không thể tạo class trùng tên trong cùng namespace
    Cho class "MyApp-Data-Customer" đã tồn tại trong hệ thống
    Khi tôi điều hướng đến Class Inventory "/studio/class-inventory"
    Và tôi nhấn nút "New Class"
    Và tôi nhập tên class "Customer" vào [data-testid="class-name-input"]
    Và tôi chọn loại class "Data" từ dropdown [data-testid="class-type-select"]
    Và tôi nhập class cha "MyApp-Data" vào [data-testid="inherits-from-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lỗi "Class đã tồn tại trong namespace này"
