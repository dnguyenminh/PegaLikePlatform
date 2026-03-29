# language: vi
@api @journey
Tính năng: Developer Journey — Tạo ứng dụng từ đầu
  Là một developer trên BPM Platform
  Tôi muốn tạo ứng dụng hoàn chỉnh qua API
  Để verify developer workflow end-to-end

  Tình huống: Developer tạo ứng dụng từ đầu đến chạy được
    # Step 1: Tạo Class Hierarchy
    Khi tôi tạo class "Work-MyApp" inherits từ "@baseclass"
    Và tôi tạo class "Work-MyApp-Order" inherits từ "Work-MyApp"
    Thì cả 2 classes tồn tại trong hệ thống

    # Step 2: Tạo Rules
    Khi tôi tạo CaseType rule cho class "Work-MyApp-Order" với 2 stages
    Và tôi tạo Flow rule "ProcessOrder" với Start → Assignment → End
    Và tôi tạo Decision Table "ValidateOrder" với 2 rows
    Và tôi tạo Section rule "OrderForm" với 3 fields
    Thì tất cả rules có status AVAILABLE

    # Step 3: Tạo và xử lý Case
    Khi tôi tạo case mới với caseType "Work-MyApp-Order"
    Và tôi start flow "ProcessOrder"
    Và tôi complete assignment
    Thì case được resolve thành công

    # Step 4: Verify Rule Resolution
    Khi tôi resolve rule "ProcessOrder" cho class "Work-MyApp-Order"
    Thì kết quả trả về đúng rule
