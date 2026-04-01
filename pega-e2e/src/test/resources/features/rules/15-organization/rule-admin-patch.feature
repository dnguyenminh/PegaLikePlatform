# language: vi
@ui @designer @rule-admin-patch
Tính năng: Quản lý Patch trong Dev Studio
  Là một System Administrator trên BPM Platform
  Tôi muốn tạo và áp dụng Patch (gói vá lỗi khẩn cấp)
  Để triển khai hotfix mà không cần đóng gói lại toàn bộ RAP

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Xem danh sách patches
    Khi tôi điều hướng đến "/studio/devops/patches"
    Thì tôi thấy trang [data-testid="patch-manager-page"]
    Và [data-testid="patch-table"] hiển thị danh sách patches
    Và mỗi dòng hiển thị: patch name, mô tả, số rules, trạng thái

  Tình huống: Tạo patch với included rules
    Khi tôi điều hướng đến "/studio/devops/patches"
    Và tôi nhấn nút [data-testid="create-patch-button"]
    Và tôi nhập "HOTFIX-2025-001" vào [data-testid="patch-name-input"]
    Và tôi nhập mô tả "Fix lỗi tính lãi suất cho khách VIP"
    Và tôi nhấn nút [data-testid="add-rule-button"]
    Và tôi thêm rule: class "MyApp-Decision" name "DetermineInterestRate" type "Rule-Declare-DecisionTable"
    Và tôi nhấn nút [data-testid="add-rule-button"]
    Và tôi thêm rule: class "MyApp-Work-Loan" name "CalculateRate" type "Rule-Obj-Activity"
    Thì [data-testid="included-rules-list"] hiển thị 2 rules
    Khi tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Patch đã được tạo thành công"

  Tình huống: Áp dụng patch
    Cho patch "HOTFIX-2025-001" đã tồn tại với 2 rules
    Khi tôi điều hướng đến "/studio/devops/patches"
    Và tôi click vào patch "HOTFIX-2025-001" trong [data-testid="patch-table"]
    Và tôi nhấn nút "Apply Patch"
    Thì hệ thống hiển thị danh sách rules sẽ được cập nhật
    Khi tôi xác nhận dialog "Bạn có chắc muốn áp dụng patch này?"
    Thì tôi thấy thông báo "Patch đã được áp dụng thành công"
    Và trạng thái patch chuyển thành "APPLIED"

  Tình huống: Lỗi validation khi tên patch không đúng quy tắc
    Khi tôi điều hướng đến "/studio/devops/patches"
    Và tôi nhấn nút [data-testid="create-patch-button"]
    Và tôi nhập "invalid patch name!" vào [data-testid="patch-name-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lỗi "Tên patch phải theo format: HOTFIX-YYYY-NNN" trên ô [data-testid="patch-name-input"]
    Và patch không được tạo
