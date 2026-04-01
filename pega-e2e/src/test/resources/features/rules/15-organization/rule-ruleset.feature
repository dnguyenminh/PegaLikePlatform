# language: vi
@ui @designer @rule-ruleset
Tính năng: Quản lý Ruleset trong Dev Studio
  Là một Application Architect trên BPM Platform
  Tôi muốn quản lý Ruleset Name và Version qua Dev Studio
  Để kiểm soát vòng đời phát triển và triển khai ứng dụng

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Xem danh sách rulesets
    Khi tôi điều hướng đến "/studio/devops/rulesets"
    Thì tôi thấy trang [data-testid="ruleset-manager-page"]
    Và [data-testid="ruleset-table"] hiển thị danh sách rulesets
    Và mỗi dòng hiển thị: ruleset name, type, số versions, trạng thái

  Tình huống: Tạo ruleset mới
    Khi tôi điều hướng đến "/studio/devops/rulesets"
    Và tôi nhấn nút [data-testid="create-ruleset-button"]
    Và tôi nhập "MyApp-Loan" vào [data-testid="ruleset-name-input"]
    Và tôi chọn type "APPLICATION" từ dropdown ruleset type
    Và tôi nhập mô tả "Ruleset cho module Loan"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Ruleset đã được tạo thành công"
    Và [data-testid="ruleset-table"] hiển thị dòng "MyApp-Loan" với type "APPLICATION"

  Tình huống: Tạo ruleset version mới
    Cho ruleset "MyApp-Loan" đã tồn tại
    Khi tôi điều hướng đến "/studio/devops/rulesets"
    Và tôi click vào ruleset "MyApp-Loan" trong [data-testid="ruleset-table"]
    Thì tôi thấy [data-testid="ruleset-versions-table"]
    Khi tôi nhấn nút "Add Version"
    Và tôi nhập version "01-02-01"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Ruleset version đã được tạo thành công"
    Và [data-testid="ruleset-versions-table"] hiển thị version "01-02-01" với trạng thái "OPEN"

  Tình huống: Lock ruleset version
    Cho ruleset "MyApp-Loan" có version "01-01-01" với trạng thái "OPEN"
    Khi tôi điều hướng đến "/studio/devops/rulesets"
    Và tôi click vào ruleset "MyApp-Loan" trong [data-testid="ruleset-table"]
    Và tôi click vào version "01-01-01" trong [data-testid="ruleset-versions-table"]
    Và tôi nhấn nút [data-testid="lock-button"]
    Và tôi xác nhận dialog "Bạn có chắc muốn lock version này?"
    Thì tôi thấy thông báo "Ruleset version đã được lock thành công"
    Và version "01-01-01" hiển thị trạng thái "LOCKED"
    Và nút [data-testid="lock-button"] bị ẩn

  Tình huống: Không thể ghi rule vào ruleset đã locked
    Cho ruleset "MyApp-Loan" có version "01-01-01" với trạng thái "LOCKED"
    Khi tôi điều hướng đến "/studio/flow-designer/MyApp-Work-Loan/new"
    Và tôi nhập tên rule "NewFlow"
    Và tôi chọn ruleset "MyApp-Loan" version "01-01-01"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo lỗi "Không thể lưu rule vào ruleset đã locked: MyApp-Loan 01-01-01"
    Và rule không được tạo
