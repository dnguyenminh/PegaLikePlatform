# language: vi
@ui @designer @rule-connect-rest
Tính năng: Thiết kế REST Connector trong Dev Studio
  Là một System Architect, tôi muốn cấu hình REST API connectors cho integration

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở REST Connector Designer và thấy cấu trúc form
    Khi tôi điều hướng đến "/studio/rest-connector-designer/Work-Loan/GetCustomer"
    Thì tôi thấy form [data-testid="rest-connector-designer-form"]
    Và tôi thấy field "Endpoint URL " [data-testid="endpoint-url-input"]
    Và tôi thấy dropdown "HTTP Method " [data-testid="http-method-select"]

  Tình huống: Cấu hình GET endpoint với URL
    Cho tôi đang ở "REST Connector" Designer cho "GetCustomer"
    Khi tôi nhập "https://api.example.com/customers/{id}" vào [data-testid="endpoint-url-input"]
    Và tôi chọn "GET" trong [data-testid="http-method-select"]
    Và tôi nhập "10000" vào [data-testid="timeout-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Connector" được lưu thành công

  Tình huống: Thêm request headers
    Cho tôi đang ở "REST Connector" Designer cho "GetCustomer"
    Khi tôi nhấn nút [data-testid="add-header-button"]
    Và tôi nhập Header Name "Accept" và Value "application/json"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì bảng Headers có "Accept: application/json"

  Tình huống: Cấu hình OAUTH2 authentication
    Cho tôi đang ở "REST Connector" Designer cho "SecureAPI"
    Khi tôi chọn "OAUTH2" trong [data-testid="auth-type-select"]
    Và tôi nhập Auth Profile reference
    Và tôi nhấn nút [data-testid="save-button"]
    Thì Authentication được lưu là OAUTH2

  Tình huống: Lỗi validation khi URL trống
    Cho tôi đang ở "REST Connector" Designer cho "EmptyConnector"
    Khi tôi để trống [data-testid="endpoint-url-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi "Endpoint URL là trường bắt buộc"
