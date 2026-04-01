# language: vi
@ui @designer @async-jobscheduler
Tính năng: Thiết kế Job Scheduler trong Dev Studio
  Là một System Architect, tôi muốn quản lý Job Scheduler

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Job Scheduler Designer và thấy form
    Khi tôi điều hướng đến trang "Job Scheduler" Designer
    Thì tôi thấy form cấu hình "Job Scheduler"

  Tình huống: Tạo Job Scheduler mới
    Cho tôi đang ở "Job Scheduler" Designer
    Khi tôi điền các trường: cronExpression, activityRule, nodeClassification
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Job Scheduler" được lưu thành công

  Tình huống: Chỉnh sửa Job Scheduler đã tồn tại
    Cho đã có "Job Scheduler" rule trong hệ thống
    Khi tôi mở rule đó và sửa thông tin
    Và tôi nhấn nút [data-testid="save-button"]
    Thì version tăng lên

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Job Scheduler" Designer
    Khi tôi để trống trường bắt buộc
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
