# language: vi
@api @data
Tính năng: Declare Trigger, OnChange, Index
  Là một BPM Platform
  Tôi muốn declarative rules tự động fire khi data thay đổi

  Tình huống: Declare Trigger AFTER_SAVE fire activity
    Cho hệ thống đã có Declare Trigger cho class "Work-Loan" event SAVE timing AFTER
    Khi tôi save case instance
    Thì trigger activity được thực thi

  Tình huống: Declare OnChange fire khi property thay đổi
    Cho hệ thống đã có Declare OnChange cho property ".LoanAmount"
    Khi tôi thay đổi ".LoanAmount" từ 100 sang 200
    Thì OnChange actions được thực thi

  Tình huống: Declare OnChange không fire khi giá trị không đổi
    Cho hệ thống đã có Declare OnChange cho property ".LoanAmount"
    Khi tôi set ".LoanAmount" = 100 (giá trị cũ cũng là 100)
    Thì OnChange actions KHÔNG được thực thi

  Tình huống: Declare Index tạo searchable index
    Cho hệ thống đã có Declare Index cho ".Customer.Email" trên class "Work-Loan"
    Khi tôi save case với Customer.Email = "test@example.com"
    Thì index entry được tạo cho giá trị đó
