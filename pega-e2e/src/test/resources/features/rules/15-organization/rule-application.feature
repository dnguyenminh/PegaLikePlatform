# language: vi
@ui @designer @rule-application
Tính năng: Quản lý Application trong Dev Studio
  Là một Application Architect trên BPM Platform
  Tôi muốn quản lý Application definitions qua Dev Studio
  Để định nghĩa cấu trúc ứng dụng, rulesets và built-on stack

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Xem danh sách applications
    Khi tôi điều hướng đến "/studio/devops/applications"
    Thì tôi thấy trang [data-testid="application-manager-page"]
    Và [data-testid="app-table"] hiển thị danh sách applications
    Và mỗi dòng hiển thị: application name, version, built-on, trạng thái

  Tình huống: Tạo application mới với rulesets
    Khi tôi điều hướng đến "/studio/devops/applications"
    Và tôi nhấn nút [data-testid="create-app-button"]
    Và tôi nhập "FeCredit-Loan" vào [data-testid="app-name-input"]
    Và tôi nhập "01.01.01" vào [data-testid="app-version-input"]
    Và tôi thêm ruleset "MyApp-Loan:01-01" vào danh sách application rulesets
    Và tôi thêm ruleset "MyApp-Loan-Int:01-01" vào danh sách application rulesets
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Application đã được tạo thành công"
    Và [data-testid="app-table"] hiển thị dòng "FeCredit-Loan" version "01.01.01"

  Tình huống: Thiết lập built-on application
    Cho application "FeCredit-Loan" version "01.01.01" đã tồn tại
    Và application "PegaFW" version "01.01.01" đã tồn tại
    Khi tôi điều hướng đến "/studio/devops/applications"
    Và tôi click vào application "FeCredit-Loan" trong [data-testid="app-table"]
    Và tôi chọn "PegaFW" từ dropdown [data-testid="built-on-select"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Application đã được cập nhật thành công"
    Và built-on hiển thị "PegaFW (01.01.01)"

  Tình huống: Xem application stack (built-on hierarchy)
    Cho application "FeCredit-Loan" có built-on "PegaFW"
    Và application "PegaFW" có built-on "Pega-ProcessCommander"
    Khi tôi điều hướng đến "/studio/devops/applications"
    Và tôi click vào application "FeCredit-Loan" trong [data-testid="app-table"]
    Và tôi chọn tab "Application Stack"
    Thì tôi thấy cây hierarchy:
      | Tầng | Application             | Rulesets                    |
      | 1    | FeCredit-Loan           | MyApp-Loan, MyApp-Loan-Int  |
      | 2    | PegaFW                  | PegaFW                      |
      | 3    | Pega-ProcessCommander   | Pega-RULES                  |
