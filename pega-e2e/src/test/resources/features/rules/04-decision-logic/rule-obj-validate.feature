# language: vi
@ui @designer @rule-obj-validate
Tính năng: Thiết kế Validation Rule trong Dev Studio
  Là một Application Developer trên BPM Platform
  Tôi muốn tạo Validation Rule qua Dev Studio
  Để định nghĩa quy tắc kiểm tra hợp lệ cho properties

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Mở Validation Rule Designer
    Cho class "MyApp-Data-Customer" đã tồn tại
    Khi tôi điều hướng đến "/studio/devops/validation/MyApp-Data-Customer/ValidateCustomerInfo"
    Thì tôi thấy form [data-testid="validation-designer-form"]
    Và form hiển thị tên rule "ValidateCustomerInfo"
    Và form hiển thị class "MyApp-Data-Customer"
    Và [data-testid="validation-table"] hiển thị danh sách validations hiện có

  Tình huống: Thêm REGEX validation cho email
    Cho validation rule "ValidateCustomerInfo" đã tồn tại cho class "MyApp-Data-Customer"
    Khi tôi điều hướng đến "/studio/devops/validation/MyApp-Data-Customer/ValidateCustomerInfo"
    Và tôi nhấn nút [data-testid="add-validation-button"]
    Và tôi chọn property ".Customer.Email" từ dropdown property picker
    Và tôi đánh dấu checkbox "Required"
    Và tôi chọn format "REGEX"
    Và tôi nhập pattern "^[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}$"
    Và tôi nhập error message "Email không đúng định dạng"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Validation Rule đã được cập nhật thành công"
    Và [data-testid="validation-table"] hiển thị dòng ".Customer.Email" với format "REGEX"

  Tình huống: Thêm WHEN_RULE validation
    Cho validation rule "ValidateCustomerInfo" đã tồn tại cho class "MyApp-Data-Customer"
    Và when rule "IsValidAge" đã tồn tại
    Khi tôi điều hướng đến "/studio/devops/validation/MyApp-Data-Customer/ValidateCustomerInfo"
    Và tôi nhấn nút [data-testid="add-validation-button"]
    Và tôi chọn property ".Customer.Age" từ dropdown property picker
    Và tôi chọn format "WHEN_RULE"
    Và tôi chọn when rule "IsValidAge" từ dropdown rule picker
    Và tôi nhập error message "Tuổi khách hàng không hợp lệ"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Validation Rule đã được cập nhật thành công"
    Và [data-testid="validation-table"] hiển thị dòng ".Customer.Age" với format "WHEN_RULE"

  Tình huống: Lỗi validation khi lưu rule không có validation items
    Khi tôi điều hướng đến "/studio/devops/validation/MyApp-Data-Customer/new"
    Và tôi nhập tên rule "EmptyValidation"
    Và [data-testid="validation-table"] không có dòng nào
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lỗi "Validation Rule phải có ít nhất một validation item"
    Và rule không được tạo
