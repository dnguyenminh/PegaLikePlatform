# language: vi
@ui @designer @rule-obj-corr
Tính năng: Thiết kế Correspondence trong Dev Studio
  Là một System Architect, tôi muốn tạo email/SMS templates cho thông báo

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Correspondence Designer và thấy cấu trúc form
    Khi tôi điều hướng đến "/studio/correspondence-designer/Work-Loan/LoanUpdate"
    Thì tôi thấy form [data-testid="correspondence-designer-form"]
    Và tôi thấy dropdown Channel [data-testid="corr-type-select"]

  Tình huống: Tạo EMAIL correspondence với template
    Cho tôi đang ở "Correspondence" Designer cho "LoanUpdate"
    Khi tôi chọn "EMAIL" trong [data-testid="corr-type-select"]
    Và tôi nhập "Loan Application Update" vào [data-testid="subject-input"]
    Và tôi nhập "Dear <<.CustomerName>>, your loan <<.LoanId>> is <<.Status>>." vào [data-testid="body-template-textarea"]
    Và tôi nhập "noreply@company.com" vào [data-testid="from-address-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Correspondence" được lưu thành công

  Tình huống: Thêm recipient address
    Cho tôi đang ở "Correspondence" Designer cho "LoanUpdate"
    Khi tôi nhấn nút [data-testid="add-to-button"]
    Và tôi nhập "<<.CustomerEmail>>" vào recipient mới
    Và tôi nhấn nút [data-testid="save-button"]
    Thì danh sách To Addresses có "<<.CustomerEmail>>"

  Tình huống: Map template variables
    Cho tôi đang ở "Correspondence" Designer cho "LoanUpdate"
    Khi tôi nhấn nút [data-testid="add-variable-button"]
    Và tôi nhập Variable "CustomerName" mapping tới ".CustomerName"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì bảng Variables có mapping "CustomerName" → ".CustomerName"

  Tình huống: Lỗi validation khi Subject trống
    Cho tôi đang ở "Correspondence" Designer cho "EmptyCorr"
    Khi tôi để trống [data-testid="subject-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi "Subject là trường bắt buộc"
