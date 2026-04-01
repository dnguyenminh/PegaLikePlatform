# language: vi
@ui @designer @rule-obj-fieldvalue
Tính năng: Thiết kế Field Value (i18n) trong Dev Studio
  Là một System Architect, tôi muốn quản lý Field Value (i18n) rules

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở Field Value (i18n) Designer và thấy form
    Khi tôi điều hướng đến trang "Field Value (i18n)" Designer
    Thì tôi thấy form [data-testid="fieldvalue-designer-form"]

  Tình huống: Tạo Field Value (i18n) mới và Save
    Cho tôi đang ở "Field Value (i18n)" Designer
    Khi tôi điền các trường: fieldName, fieldValue, localizedValue, languageCode
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "Field Value (i18n)" được lưu thành công

  Tình huống: Chỉnh sửa Field Value (i18n) đã tồn tại
    Cho đã có "Field Value (i18n)" rule trong hệ thống
    Khi tôi mở "Field Value (i18n)" rule đó
    Thì form hiển thị dữ liệu đã lưu

  Tình huống: Lỗi validation khi thiếu trường bắt buộc
    Cho tôi đang ở "Field Value (i18n)" Designer
    Khi tôi để trống [data-testid="field-name-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi validation
