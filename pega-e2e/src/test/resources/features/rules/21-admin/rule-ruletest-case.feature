# language: vi
@ui @designer @rule-ruletest-case
Tính năng: Quản lý Rule Test Cases trong Dev Studio
  Là một Developer, tôi muốn tạo unit test cases cho rules

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Tạo Test Case cho Decision Table
    Khi tôi điều hướng đến trang "Rule Test Case" Designer
    Và tôi chọn target rule "CreditRiskDT" loại "Rule-Declare-DecisionTable"
    Và tôi cấu hình test inputs và expected outputs
    Và tôi nhấn nút [data-testid="save-button"]
    Thì Test Case được lưu

  Tình huống: Chạy Test Case và xem kết quả
    Cho đã có Test Case cho "CreditRiskDT"
    Khi tôi nhấn nút Run Test
    Thì hiển thị kết quả PASS hoặc FAIL với chi tiết

  Tình huống: Lỗi khi target rule không tồn tại
    Khi tôi chọn target rule không tồn tại
    Thì hiển thị lỗi "Target rule not found"
