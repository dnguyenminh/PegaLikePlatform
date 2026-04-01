# language: vi
@ui @designer @rule-admin-product
Tính năng: Quản lý Product Package (RAP) trong Dev Studio
  Là một Application Architect trên BPM Platform
  Tôi muốn đóng gói ứng dụng thành RAP (Rule Application Package)
  Để triển khai ứng dụng lên môi trường khác

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Xem danh sách products
    Khi tôi điều hướng đến "/studio/devops/products"
    Thì tôi thấy trang [data-testid="product-package-page"]
    Và [data-testid="product-table"] hiển thị danh sách products
    Và mỗi dòng hiển thị: product name, version, applications, trạng thái

  Tình huống: Tạo product mới
    Cho application "FeCredit-Loan" version "01.01.01" đã tồn tại
    Khi tôi điều hướng đến "/studio/devops/products"
    Và tôi nhấn nút [data-testid="create-product-button"]
    Và tôi nhập tên product "FeCredit-Loan-RAP"
    Và tôi nhập version "1.0.0"
    Và tôi thêm application "FeCredit-Loan" vào danh sách applications
    Và tôi đánh dấu checkbox "Include Data Types"
    Và tôi đánh dấu checkbox "Include Access Groups"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Product đã được tạo thành công"
    Và [data-testid="product-table"] hiển thị dòng "FeCredit-Loan-RAP" version "1.0.0"

  Tình huống: Export RAP
    Cho product "FeCredit-Loan-RAP" version "1.0.0" đã tồn tại
    Khi tôi điều hướng đến "/studio/devops/products"
    Và tôi click vào product "FeCredit-Loan-RAP" trong [data-testid="product-table"]
    Và tôi nhấn nút [data-testid="export-rap-button"]
    Thì hệ thống bắt đầu quá trình đóng gói
    Và tôi thấy thông báo "RAP đã được export thành công"
    Và trình duyệt tải xuống file "FeCredit-Loan-RAP-1.0.0.rap"

  Tình huống: Import RAP với validation dependencies
    Khi tôi điều hướng đến "/studio/devops/products"
    Và tôi nhấn nút [data-testid="import-rap-button"]
    Và tôi chọn file "FeCredit-Loan-RAP-1.0.0.rap" để upload
    Thì hệ thống hiển thị màn hình xác nhận import
    Và màn hình hiển thị danh sách applications, rulesets, classes trong RAP
    Khi hệ thống phát hiện ruleset "MyApp-Loan-Int" chưa tồn tại trên target
    Thì tôi thấy cảnh báo "Missing dependency: MyApp-Loan-Int"
    Và nút "Import" bị vô hiệu hóa cho đến khi dependencies được giải quyết
