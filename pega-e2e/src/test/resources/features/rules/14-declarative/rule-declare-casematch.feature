# language: vi
@ui @designer @rule-declare-casematch
Tính năng: Thiết kế Case Match trong Dev Studio
  Là một System Architect, tôi muốn cấu hình duplicate detection cho Cases

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"

  Tình huống: Mở CaseMatch Designer và thấy form
    Khi tôi điều hướng đến trang "CaseMatch" Designer
    Thì tôi thấy form [data-testid="casematch-designer-form"]
    Và tôi thấy bảng "Match Criteria " [data-testid="match-criteria-table"]

  Tình huống: Thêm match criteria và Save
    Cho tôi đang ở "CaseMatch" Designer
    Khi tôi nhấn nút [data-testid="add-criteria-button"]
    Và tôi cấu hình criteria: sourceProperty ".CustomerName", targetProperty ".CustomerName", matchType "FUZZY", weight 80
    Và tôi nhập "70" vào [data-testid="threshold-input"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì "CaseMatch" được lưu thành công

  Tình huống: Thêm nhiều criteria với matchType khác nhau
    Cho tôi đang ở "CaseMatch" Designer
    Khi tôi thêm criteria EXACT cho ".Email" weight 100
    Và tôi thêm criteria PHONETIC cho ".PhoneNumber" weight 60
    Và tôi nhấn nút [data-testid="save-button"]
    Thì bảng Match Criteria có 2 dòng

  Tình huống: Lỗi validation khi không có criteria
    Cho tôi đang ở "CaseMatch" Designer
    Khi tôi để trống bảng criteria
    Và tôi nhấn nút [data-testid="save-button"]
    Thì hiển thị lỗi "Cần ít nhất 1 match criteria"
