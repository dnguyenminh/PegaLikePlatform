# language: vi
@ui @designer @rule-declare-decisiontable
Tính năng: Tạo và quản lý Decision Table trong Dev Studio
  Là một System Architect trên BPM Platform
  Tôi muốn tạo Decision Table qua Dev Studio
  Để cấu hình logic nghiệp vụ dạng bảng quyết định

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Tạo Decision Table với condition và result columns
    Khi tôi điều hướng đến "/studio/decision-table/MyApp-Decision/new"
    Và tôi nhập tên rule "DetermineRiskLevel"
    Và tôi thêm condition column với property ".Customer.CreditScore" và operator "GTE" vào [data-testid="decision-table-grid"]
    Và tôi thêm condition column với property ".LoanAmount" và operator "LTE"
    Và tôi thêm result column với property ".Result.RiskLevel"
    Và tôi chọn evaluation strategy "FIRST_HIT" từ dropdown [data-testid="evaluation-strategy-select"]
    Và tôi nhấn nút [data-testid="add-row-button"]
    Và tôi nhập hàng 1: CreditScore "750", LoanAmount "500000000", RiskLevel "LOW"
    Và tôi nhấn nút [data-testid="add-row-button"]
    Và tôi nhập hàng 2: CreditScore "600", LoanAmount "200000000", RiskLevel "MEDIUM"
    Và tôi nhấn nút [data-testid="add-row-button"]
    Và tôi nhập hàng 3: CreditScore "0", LoanAmount "999999999", RiskLevel "HIGH"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Decision Table đã được tạo thành công"
    Và [data-testid="decision-table-grid"] hiển thị 3 hàng dữ liệu

  Tình huống: Thiết lập hàng default (otherwise)
    Cho decision table "DetermineRiskLevel" đã tồn tại với 3 hàng
    Khi tôi điều hướng đến "/studio/decision-table/MyApp-Decision/DetermineRiskLevel"
    Và tôi nhấn nút [data-testid="add-row-button"]
    Và tôi đánh dấu hàng mới là "Otherwise" (default)
    Và tôi nhập result RiskLevel "UNKNOWN"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Decision Table đã được cập nhật thành công"
    Và hàng cuối cùng hiển thị nhãn "Otherwise"

  Tình huống: Chọn evaluation strategy ALL_MATCHES
    Khi tôi điều hướng đến "/studio/decision-table/MyApp-Decision/new"
    Và tôi nhập tên rule "ApplicableDiscounts"
    Và tôi thêm condition column với property ".Customer.Tier" và operator "EQ"
    Và tôi thêm result column với property ".Result.DiscountCode"
    Và tôi chọn evaluation strategy "ALL_MATCHES" từ dropdown [data-testid="evaluation-strategy-select"]
    Và tôi nhấn nút [data-testid="add-row-button"]
    Và tôi nhập hàng 1: Tier "GOLD", DiscountCode "GOLD10"
    Và tôi nhấn nút [data-testid="add-row-button"]
    Và tôi nhập hàng 2: Tier "GOLD", DiscountCode "LOYALTY5"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Decision Table đã được tạo thành công"
    Và evaluation strategy hiển thị "ALL_MATCHES"

  Tình huống: Chỉnh sửa Decision Table — thêm hàng mới
    Cho decision table "DetermineRiskLevel" đã tồn tại
    Khi tôi điều hướng đến "/studio/decision-table/MyApp-Decision/DetermineRiskLevel"
    Thì [data-testid="decision-table-grid"] hiển thị các hàng hiện có
    Khi tôi nhấn nút [data-testid="add-row-button"]
    Và tôi nhập hàng mới: CreditScore "500", LoanAmount "100000000", RiskLevel "VERY_HIGH"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Decision Table đã được cập nhật thành công"
    Và version của decision table tăng lên

  Tình huống: Lỗi validation khi không có condition column
    Khi tôi điều hướng đến "/studio/decision-table/MyApp-Decision/new"
    Và tôi nhập tên rule "EmptyTable"
    Và tôi thêm result column với property ".Result.Value"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lỗi "Decision Table phải có ít nhất một condition column"

  Tình huống: Sắp xếp lại thứ tự hàng bằng drag-drop
    Cho decision table "DetermineRiskLevel" đã tồn tại với 3 hàng
    Khi tôi điều hướng đến "/studio/decision-table/MyApp-Decision/DetermineRiskLevel"
    Và tôi kéo hàng 3 lên vị trí hàng 1 trong [data-testid="decision-table-grid"]
    Thì hàng 1 hiển thị RiskLevel "HIGH"
    Khi tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Decision Table đã được cập nhật thành công"
