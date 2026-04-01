# language: vi
@ui @designer @rule-obj-flow
Tính năng: Thiết kế Flow trong Dev Studio
  Là một System Architect trên BPM Platform
  Tôi muốn thiết kế Flow qua Flow Designer với canvas và shape palette
  Để cấu hình luồng xử lý chi tiết cho mỗi process

  Bối cảnh:
    Cho tôi đã đăng nhập với tài khoản "admin" và mật khẩu "password123"
    Và tôi đang ở trang Dev Studio "/studio/"

  Tình huống: Mở Flow Designer và thấy canvas với shape palette
    Khi tôi điều hướng đến "/studio/flow-designer/MyApp-Work-PersonalLoan/CollectInfo"
    Thì tôi thấy giao diện Flow Designer
    Và tôi thấy canvas trống [data-testid="flow-canvas"]
    Và tôi thấy Shape Palette bên trái [data-testid="shape-palette"]
    Và Shape Palette có nhóm "General" chứa Start, End, Assignment, Decision

  Tình huống: Kéo thả shapes và kết nối thành flow cơ bản
    Cho tôi đang ở "Flow" Designer cho "CollectInfo"
    Khi tôi kéo shape "Start" từ [data-testid="shape-palette"] vào [data-testid="flow-canvas"]
    Và tôi kéo shape "Assignment" từ [data-testid="shape-palette"] vào [data-testid="flow-canvas"]
    Và tôi kéo shape "End" từ [data-testid="shape-palette"] vào [data-testid="flow-canvas"]
    Và tôi kéo connector từ "Start" đến "Assignment"
    Và tôi kéo connector từ "Assignment" đến "End"
    Thì canvas hiển thị flow: Start → Assignment → End
    Khi tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Flow đã được lưu thành công"

  Tình huống: Thêm Decision shape với 2 nhánh
    Cho tôi đang ở "Flow" Designer cho "ApprovalFlow"
    Và canvas có flow: Start → Assignment
    Khi tôi kéo shape "Decision" từ [data-testid="shape-palette"] vào [data-testid="flow-canvas"]
    Và tôi click vào shape "Decision"
    Và tôi nhập biểu thức ".LoanAmount > 100000000" vào Properties Panel
    Và tôi kéo shape "End" thứ nhất vào canvas với label "Approved"
    Và tôi kéo shape "End" thứ hai vào canvas với label "Rejected"
    Và tôi kéo connector từ "Decision" đến "Approved" với label "True"
    Và tôi kéo connector từ "Decision" đến "Rejected" với label "False"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Flow đã được lưu thành công"
    Và Decision shape có 2 connectors đi ra

  Tình huống: Cấu hình Assignment shape qua Properties Panel
    Cho tôi đang ở "Flow" Designer cho "CollectInfo"
    Và canvas có shape "Assignment"
    Khi tôi click vào shape "Assignment"
    Thì Properties Panel bên phải hiển thị
    Và Properties Panel có fields: assignTo, viewId, flowAction
    Khi tôi nhập "CaseWorker" vào field "assignTo"
    Và tôi chọn view "CollectInfoForm" từ dropdown "viewId"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Flow đã được lưu thành công"

  Tình huống: Validate flow thiếu End shape hiển thị lỗi
    Cho tôi đang ở "Flow" Designer cho "IncompleteFlow"
    Và canvas có flow: Start → Assignment (không có End shape)
    Khi tôi nhấn nút "Validate"
    Thì tôi thấy thông báo lỗi "Flow phải có ít nhất một End shape"
    Và canvas hiển thị validation overlay với cảnh báo

  Tình huống: Chỉnh sửa flow hiện có
    Cho flow "CollectInfo" đã tồn tại với Start → Assignment → End
    Khi tôi điều hướng đến "/studio/flow-designer/MyApp-Work-PersonalLoan/CollectInfo"
    Thì canvas hiển thị flow hiện có: Start → Assignment → End
    Khi tôi kéo shape "Automation" từ [data-testid="shape-palette"] vào [data-testid="flow-canvas"]
    Và tôi chèn "Automation" giữa "Assignment" và "End"
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Flow đã được lưu thành công"
    Và version của flow tăng lên
